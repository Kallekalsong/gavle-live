// Server-side data builder (run in CI before `vite build`, and locally via `npm run data`).
// Fetches REAL data from free public sources and writes JSON snapshots to public/data/.
// Nothing here invents data: on failure we emit empty lists + error status.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { XMLParser } from 'fast-xml-parser';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.resolve(__dirname, '../public/data');
const FETCH_TIMEOUT_MS = 20000;
const USER_AGENT = 'GavleLiveBot/1.0 (+https://github.com/Kallekalsong/gavle-live)';

const NEWS_SOURCES = [
  { name: 'Gefle Dagblad', url: 'https://www.gd.se/rss.xml', homepage: 'https://www.gd.se' },
  { name: 'Gävle kommun', url: 'https://www.gavle.se/rss', homepage: 'https://www.gavle.se' },
  { name: 'P4 Gävleborg', url: 'https://api.sr.se/api/rss/channel/210', homepage: 'https://www.sverigesradio.se/nyheter/p4-gavleborg' },
];

const EVENT_SOURCE = { name: 'Gävle kommun – Evenemang', url: 'https://www.gavle.se/evenemang/feed/', homepage: 'https://www.gavle.se/evenemang/' };

const TRAFIKVERKET_API_URL = 'https://api.trafikinfo.trafikverket.se/v2/data.json';
const TRAFIKVERKET_KEY_HELP =
  'Trafikverket kräver en kostnadsfri API-nyckel. Skapa konto på https://data.trafikverket.se/ , begär en API-nyckel, och sätt den som GitHub Secret "TRAFIKVERKET_API_KEY" (eller miljövariabel TRAFIKVERKET_API_KEY) i bygget. Utan nyckel visas inga trafikhändelser.';

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@_',
  trimValues: true,
  processEntities: true,
  htmlEntities: true,
  cdataPropName: '__cdata',
});

async function fetchWithTimeout(url, { method = 'GET', headers = {}, body } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(url, { method, headers: { 'User-Agent': USER_AGENT, ...headers }, body, signal: controller.signal });
    return res;
  } finally {
    clearTimeout(timer);
  }
}

function textOf(node) {
  if (node == null) return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(textOf).join(' ');
  if (typeof node === 'object') {
    if (node.__cdata) return textOf(node.__cdata);
    if (node['#text'] != null) return textOf(node['#text']);
    return '';
  }
  return '';
}

function stripHtml(html) {
  return String(html ?? '')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#8211;|&#8212;|&ndash;|&mdash;/gi, '–')
    .replace(/&#8217;|&rsquo;|&#8216;|&lsquo;/gi, "'")
    .replace(/&#8221;|&#8220;|&ldquo;|&rdquo;/gi, '"')
    .replace(/&#\d+;/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function toIso(dateStr) {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
}

function parseRssItems(xml, source) {
  const doc = parser.parse(xml);
  const channel = doc?.rss?.channel ?? doc?.feed ?? {};
  let items = channel.item ?? channel.entry ?? [];
  if (!Array.isArray(items)) items = [items];

  return items
    .map((it, i) => {
      const title = stripHtml(textOf(it.title)).trim();
      const linkRaw = it.link;
      let link = '';
      if (typeof linkRaw === 'string') link = linkRaw;
      else if (Array.isArray(linkRaw)) link = textOf(linkRaw[0]) || (linkRaw[0]?.['@_href'] ?? '');
      else if (linkRaw && typeof linkRaw === 'object') link = linkRaw['@_href'] ?? textOf(linkRaw);
      const description = it.description ?? it.summary ?? it['content:encoded'] ?? '';
      const pub = it.pubDate ?? it.published ?? it.updated ?? it['dc:date'] ?? it.date ?? null;
      const id = textOf(it.guid ?? it.id ?? link ?? `${source.name}-${i}`) || `${source.name}-${i}`;
      const image =
        it.enclosure?.['@_url'] ??
        it['media:content']?.['@_url'] ??
        (Array.isArray(it['media:content']) ? it['media:content'][0]?.['@_url'] : undefined);
      const category = Array.isArray(it.category) ? stripHtml(textOf(it.category[0])) : stripHtml(textOf(it.category));
      return {
        id: String(id).trim(),
        title,
        link: (link || source.homepage || '').trim(),
        pubDate: toIso(textOf(pub)),
        excerpt: stripHtml(textOf(description)).slice(0, 280),
        source: source.name,
        sourceUrl: source.homepage,
        image: image ? String(image) : undefined,
        category: category || undefined,
        // keep raw content for event parsing
        _rawContent: textOf(it['content:encoded'] ?? '') || textOf(description),
      };
    })
    .filter((it) => it.title && it.link);
}

// ---------- Swedish event date parsing ----------
const SW_MONTHS = {
  januari: 0, februari: 1, mars: 2, april: 3, maj: 4, juni: 5, juli: 6, augusti: 7, september: 8, oktober: 9, november: 10, december: 11,
  jan: 0, feb: 1, mar: 2, apr: 3, jun: 5, jul: 6, aug: 7, sep: 8, okt: 9, nov: 10, dec: 11,
};

function parseSwedishDate(text, referenceYear) {
  if (!text) return null;
  const t = text.toLowerCase();
  // match "22 mars", "22 mars 2027", "8 feb", optionally "kl. 19.00"
  const re = /(\d{1,2})\s*(?:kl\.?\s*)?(januari|februari|mars|april|maj|juni|juli|augusti|september|oktober|november|december|jan|feb|mar|apr|jun|jul|aug|sep|okt|nov|dec)\.?\s*(\d{4})?(?:\s*kl\.?\s*(\d{1,2})[.:](\d{2}))?/;
  const m = t.match(re);
  if (!m) return null;
  const day = parseInt(m[1], 10);
  const month = SW_MONTHS[m[2]];
  if (month == null || day < 1 || day > 31) return null;
  let year = m[3] ? parseInt(m[3], 10) : referenceYear;
  // build date
  const hour = m[4] ? parseInt(m[4], 10) : 12;
  const minute = m[5] ? parseInt(m[5], 10) : 0;
  const d = new Date(Date.UTC(year, month, day, hour, minute));
  if (Number.isNaN(d.getTime())) return null;
  // if no explicit year and the date is in the past, assume next year
  if (!m[3]) {
    const now = new Date();
    if (d.getTime() < now.getTime() - 86400000) {
      d.setUTCFullYear(year + 1);
    }
  }
  return d.toISOString();
}

function extractEventField(rawContent, labels) {
  const html = rawContent || '';
  for (const label of labels) {
    // match <strong>Label</strong>: value  or  Label: value
    const re = new RegExp(`(?:<strong>\\s*)?${label}\\s*(?:<\\/strong>)?\\s*[:：]\\s*([^<\\n]+)`, 'i');
    const m = html.match(re);
    if (m) return stripHtml(m[1]).trim().replace(/[.;]\s*$/, '');
  }
  return null;
}

// ---------- News ----------
async function buildNews() {
  const items = [];
  const sources = [];
  for (const source of NEWS_SOURCES) {
    try {
      const res = await fetchWithTimeout(source.url, { headers: { Accept: 'application/rss+xml, application/xml, text/xml, */*' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const xml = await res.text();
      const parsed = parseRssItems(xml, source).map(({ _rawContent, ...rest }) => rest);
      sources.push({ name: source.name, url: source.url, ok: true, count: parsed.length });
      items.push(...parsed);
    } catch (err) {
      sources.push({ name: source.name, url: source.url, ok: false, count: 0, error: String(err?.message ?? err) });
    }
  }
  // de-dup by link, sort newest first
  const seen = new Set();
  const deduped = [];
  for (const it of items.sort((a, b) => (b.pubDate ?? '').localeCompare(a.pubDate ?? ''))) {
    if (seen.has(it.link)) continue;
    seen.add(it.link);
    deduped.push(it);
  }
  return { generatedAt: new Date().toISOString(), items: deduped.slice(0, 60), sources };
}

// ---------- Events ----------
async function buildEvents() {
  const events = [];
  const sources = [];
  const refYear = new Date().getUTCFullYear();
  try {
    const res = await fetchWithTimeout(EVENT_SOURCE.url, { headers: { Accept: 'application/rss+xml, application/xml, text/xml, */*' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const xml = await res.text();
    const parsed = parseRssItems(xml, { name: EVENT_SOURCE.name, homepage: EVENT_SOURCE.homepage });
    for (const it of parsed) {
      const raw = it._rawContent || it.excerpt;
      const location = extractEventField(raw, ['Plats', 'När och var', 'Ställe']) || extractEventField(it.excerpt, ['Plats']) || null;
      const tidText = extractEventField(raw, ['Tid', 'När', 'Datum', 'Tidpunkt']);
      const dateText = tidText || null;
      const date = parseSwedishDate(raw, refYear) || parseSwedishDate(it.excerpt, refYear);
      events.push({
        id: it.id,
        title: it.title,
        date: date || null, // event date if confidently parsed; never fall back to publication date
        dateText,
        location,
        link: it.link,
        source: EVENT_SOURCE.name,
        sourceUrl: EVENT_SOURCE.homepage,
        verification: 'verified',
        category: it.category,
        excerpt: it.excerpt,
        publishedAt: it.pubDate,
        // expose whether we actually parsed an event date
        hasParsedEventDate: Boolean(date),
      });
    }
    sources.push({ name: EVENT_SOURCE.name, url: EVENT_SOURCE.url, ok: true, count: events.length });
  } catch (err) {
    sources.push({ name: EVENT_SOURCE.name, url: EVENT_SOURCE.url, ok: false, count: 0, error: String(err?.message ?? err) });
  }

  // manually curated events (clearly separated, never mixed with verified source data)
  let curated = [];
  try {
    const rawCurated = await readFile(path.resolve(__dirname, 'curated-events.json'), 'utf-8');
    const list = JSON.parse(rawCurated);
    if (Array.isArray(list)) curated = list.map((c) => ({ ...c, verification: 'curated' }));
  } catch {
    curated = [];
  }

  events.sort((a, b) => String(a.date ?? '').localeCompare(String(b.date ?? '')));
  return { generatedAt: new Date().toISOString(), events, sources, curated };
}

// ---------- Traffic (Trafikverket) ----------
function pick(obj, keys) {
  if (!obj || typeof obj !== 'object') return undefined;
  for (const k of keys) if (obj[k] != null) return obj[k];
  return undefined;
}

function normalizeSeverity(dev) {
  const sev = String(pick(dev, ['SeverityCode', 'SeverityText', 'Severity']) ?? '').toLowerCase();
  if (sev.includes('3') || sev.includes('high') || sev.includes('alert') || sev.includes('stor') || sev.includes('kraftig')) return 'alert';
  if (sev.includes('2') || sev.includes('medium') || sev.includes('warning') || sev.includes('måttlig')) return 'warning';
  return 'info';
}

async function buildTraffic() {
  const apiKey = process.env.TRAFIKVERKET_API_KEY || process.env.VITE_TRAFIKVERKET_API_KEY || '';
  const hasApiKey = Boolean(apiKey);
  const base = {
    generatedAt: new Date().toISOString(),
    hasApiKey,
    source: 'Trafikverket',
    sourceUrl: 'https://www.trafikverket.se',
    keyHelp: hasApiKey ? undefined : TRAFIKVERKET_KEY_HELP,
    officialLinks: [
      { name: 'Trafikverket – trafikinformation', url: 'https://www.trafikverket.se/trafikinformation/' },
      { name: 'Trafikverket – öppna data', url: 'https://data.trafikverket.se/' },
      { name: 'Vägverket kamera', url: 'https://www.trafikverket.se/trafikinformation/vag/kamera/' },
      { name: 'X-Trafik reseplanerare', url: 'https://www.x-trafik.se' },
    ],
  };

  if (!hasApiKey) {
    return { ...base, ok: false, error: 'no-api-key', incidents: [] };
  }

  const body = `<REQUEST><LOGIN authenticationkey="${apiKey.replace(/"/g, '')}"/><QUERY objecttype="Situation" schemaversion="1"><FILTER></FILTER></QUERY></REQUEST>`;
  try {
    const res = await fetchWithTimeout(TRAFIKVERKET_API_URL, { method: 'POST', headers: { 'Content-Type': 'application/xml', Accept: 'application/json' }, body });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const result = data?.RESPONSE?.RESULT ?? [];
    if (result[0]?.ERROR) throw new Error(result[0].ERROR.MESSAGE ?? 'Trafikverket error');
    const situations = result.flatMap((r) => r?.Situation ?? []);
    const incidents = situations.flatMap((sit) => {
      const deviations = sit?.Deviation ?? [];
      const list = Array.isArray(deviations) ? deviations : [deviations];
      if (list.length === 0) return [];
      return list.map((dev, idx) => ({
        id: String(pick(dev, ['Id', 'DeviationId', 'Guid']) ?? `${sit.Id ?? 'sit'}-${idx}`),
        title: stripHtml(String(pick(dev, ['Header', 'MessageType', 'MessageCode']) ?? 'Trafikhändelse')),
        description: stripHtml(String(pick(dev, ['Message', 'Description']) ?? '')),
        location: pick(dev, ['LocationDescriptor', 'LocationDescription']) ? stripHtml(String(pick(dev, ['LocationDescriptor', 'LocationDescription']))) : null,
        severity: normalizeSeverity(dev),
        roadNumber: pick(dev, ['RoadNumber']) ? String(pick(dev, ['RoadNumber'])) : null,
        county: pick(dev, ['CountyNo', 'CountyName', 'County']) != null ? String(pick(dev, ['CountyNo', 'CountyName', 'County'])) : null,
        startTime: toIso(pick(dev, ['StartTime', 'StartDate']) ? String(pick(dev, ['StartTime', 'StartDate'])) : null),
        endTime: toIso(pick(dev, ['EndTime', 'EndDate']) ? String(pick(dev, ['EndTime', 'EndDate'])) : null),
        updatedAt: toIso(pick(dev, ['VersionTime', 'CreationTime', 'ModifiedTime']) ? String(pick(dev, ['VersionTime', 'CreationTime', 'ModifiedTime'])) : null),
        webLink: pick(dev, ['WebLink', 'WebPage']) ? String(pick(dev, ['WebLink', 'WebPage'])) : null,
        source: 'Trafikverket',
        messageType: pick(dev, ['MessageType']) ? String(pick(dev, ['MessageType'])) : null,
      }));
    });
    return { ...base, ok: true, incidents: incidents.slice(0, 100) };
  } catch (err) {
    return { ...base, ok: false, error: String(err?.message ?? err), incidents: [] };
  }
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  const [news, events, traffic] = await Promise.all([buildNews(), buildEvents(), buildTraffic()]);
  await writeFile(path.join(OUT_DIR, 'news.json'), JSON.stringify(news, null, 2));
  await writeFile(path.join(OUT_DIR, 'events.json'), JSON.stringify(events, null, 2));
  await writeFile(path.join(OUT_DIR, 'traffic.json'), JSON.stringify(traffic, null, 2));
  console.log(`[fetch-data] news=${news.items.length} events=${events.events.length} traffic=${traffic.incidents.length} key=${traffic.hasApiKey}`);
  for (const s of [...news.sources, ...events.sources]) {
    console.log(`  source ${s.ok ? 'OK ' : 'ERR'} ${s.name} count=${s.count}${s.error ? ' ' + s.error : ''}`);
  }
}

main().catch((err) => {
  console.error('[fetch-data] fatal', err);
  process.exit(1);
});

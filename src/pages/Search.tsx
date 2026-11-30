import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search as SearchIcon } from 'lucide-react';
import { SearchBox } from '@/components/SearchBox';
import { EmptyState } from '@/components/ui/states';
import { useNews } from '@/lib/queries';
import { useEvents } from '@/lib/queries';
import { formatDate, formatDateShort } from '@/lib/format';
import type { SearchResult } from '@/types';

const PAGES: SearchResult[] = [
  { id: 'home', title: 'Hem', subtitle: 'Startsida', href: '/', kind: 'page' },
  { id: 'weather', title: 'Väder', subtitle: 'Väderinformation från SMHI', href: '/weather', kind: 'page' },
  { id: 'events', title: 'Event', subtitle: 'Kommande evenemang i Gävle', href: '/events', kind: 'page' },
  { id: 'traffic', title: 'Trafik', subtitle: 'Trafikinformation', href: '/traffic', kind: 'page' },
  { id: 'news', title: 'Nyheter', subtitle: 'Lokala nyheter', href: '/news', kind: 'page' },
  { id: 'about', title: 'Om oss', subtitle: 'Om Gävle Live', href: '/about', kind: 'page' },
  { id: 'privacy', title: 'Integritetspolicy', href: '/privacy', kind: 'page' },
];

function match(haystack: string, q: string): boolean {
  return haystack.toLocaleLowerCase('sv').includes(q.toLocaleLowerCase('sv'));
}

export default function SearchPage() {
  const [params] = useSearchParams();
  const q = params.get('q')?.trim() ?? '';
  const { data: newsData } = useNews();
  const { data: eventsData } = useEvents();

  const results = useMemo<SearchResult[]>(() => {
    if (!q) return [];
    const out: SearchResult[] = [];
    for (const p of PAGES) {
      if (match(p.title + ' ' + (p.subtitle ?? ''), q)) out.push(p);
    }
    for (const n of newsData?.items ?? []) {
      if (match(`${n.title} ${n.excerpt} ${n.source}`, q)) {
        out.push({ id: 'news-' + n.id, title: n.title, subtitle: `${n.source}${n.pubDate ? ' · ' + formatDate(n.pubDate, { day: 'numeric', month: 'short', year: 'numeric' }) : ''}`, href: n.link, kind: 'news' });
      }
    }
    const allEvents = [...(eventsData?.events ?? []), ...(eventsData?.curated ?? [])];
    for (const e of allEvents) {
      if (match(`${e.title} ${e.location ?? ''} ${e.dateText ?? ''}`, q)) {
        out.push({ id: 'event-' + e.id, title: e.title, subtitle: `${e.location ?? 'Gävle'}${e.date ? ' · ' + formatDateShort(e.date) : ''}`, href: e.link ?? '/events', kind: 'event' });
      }
    }
    return out;
  }, [q, newsData, eventsData]);

  const pages = results.filter((r) => r.kind === 'page');
  const news = results.filter((r) => r.kind === 'news');
  const events = results.filter((r) => r.kind === 'event');

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 820 }}>
        <header className="page-header">
          <h1><SearchIcon size={28} aria-hidden="true" style={{ display: 'inline', verticalAlign: '-4px' }} /> Sök</h1>
          <p>Sök bland sidor, nyheter och event i Gävle Live.</p>
        </header>

        <div style={{ marginBottom: 'var(--space-8)' }}><SearchBox placeholder="Sök…" /></div>

        {!q ? (
          <EmptyState title="Skriv något att söka efter" message="T.ex. väder, Gävles kultur, trafik, nyheter." />
        ) : results.length === 0 ? (
          <EmptyState title={`Inga träffar för "${q}"`} message="Prova ett annat sökord." />
        ) : (
          <div aria-live="polite">
            <p className="section-subtitle">{results.length} träff{results.length === 1 ? '' : 'ar'} för "{q}"</p>
            <Section title="Sidor" items={pages} external={false} />
            <Section title="Nyheter" items={news} external />
            <Section title="Event" items={events} external />
          </div>
        )}
      </div>
    </div>
  );
}

function Section({ title, items, external }: { title: string; items: SearchResult[]; external: boolean }) {
  if (items.length === 0) return null;
  return (
    <section className="weather-section">
      <h2 className="section-title">{title}</h2>
      <ul className="news-list">
        {items.map((r) => (
          <li key={r.id} className="news-item">
            {external || r.href.startsWith('http') ? (
              <a className="news-card" href={r.href} target={r.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                <h4 className="news-title">{r.title}</h4>
                {r.subtitle && <p className="news-excerpt">{r.subtitle}</p>}
              </a>
            ) : (
              <Link className="news-card" to={r.href}>
                <h4 className="news-title">{r.title}</h4>
                {r.subtitle && <p className="news-excerpt">{r.subtitle}</p>}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

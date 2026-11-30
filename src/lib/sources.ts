// Public, free data sources used by Gävle Live.

export const NEWS_SOURCES = [
  { name: 'Gefle Dagblad', url: 'https://www.gd.se/rss.xml', homepage: 'https://www.gd.se' },
  { name: 'Gävle kommun', url: 'https://www.gavle.se/rss', homepage: 'https://www.gavle.se' },
  { name: 'P4 Gävleborg', url: 'https://api.sr.se/api/rss/channel/210', homepage: 'https://www.sverigesradio.se/nyheter/p4-gavleborg' },
] as const;

export const EVENT_SOURCES = [
  { name: 'Gävle kommun – Evenemang', url: 'https://www.gavle.se/evenemang/feed/', homepage: 'https://www.gavle.se/evenemang/' },
] as const;

export const OFFICIAL_LINKS = [
  { name: 'Gävle kommun', url: 'https://www.gavle.se' },
  { name: 'Visit Gävle', url: 'https://www.visitgavle.se' },
  { name: 'SMHI Väder', url: 'https://www.smhi.se/vader' },
  { name: 'Trafikverket', url: 'https://www.trafikverket.se' },
  { name: 'P4 Gävleborg', url: 'https://www.sverigesradio.se/nyheter/p4-gavleborg' },
  { name: 'X-Trafik', url: 'https://www.x-trafik.se' },
] as const;

export const TRAFIKVERKET_API_URL = 'https://api.trafikinfo.trafikverket.se/v2/data.json';
export const TRAFIKVERKET_KEY_SIGNUP_URL = 'https://data.trafikverket.se/';

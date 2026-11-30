// Shared domain types for Gävle Live

export type Theme = 'light' | 'dark';

// ---------- Weather (SMHI Open Data) ----------

export type SmhiSymbol = number; // Wsymb2 code 1-27

export interface WeatherNow {
  /** Air temperature in °C (forecast value for current hour). */
  temperature: number | null;
  /** Measured air temperature at station (actual observation), °C. */
  observedTemperature: number | null;
  /** Weather condition label in Swedish. */
  condition: string;
  /** SMHI Wsymb2 symbol code. */
  symbolCode: SmhiSymbol | null;
  /** Wind speed in m/s. */
  windSpeed: number | null;
  /** Wind gust in m/s. */
  windGust: number | null;
  /** Wind direction in degrees. */
  windDirection: number | null;
  /** Precipitation amount for current hour in mm. */
  precipitation: number | null;
  /** Probability of precipitation 0-100. */
  precipitationProbability: number | null;
  /** Relative humidity 0-100. */
  humidity: number | null;
  /** Air pressure at sea level hPa. */
  pressure: number | null;
  /** Time of forecast value (ISO). */
  time: string | null;
  /** Time the SMHI forecast was issued (ISO). */
  referenceTime: string | null;
  /** When we last fetched/updated locally (ISO). */
  updatedAt: string;
  /** Weather station used for observations. */
  stationName: string;
  /** Source attribution. */
  source: string;
  sourceUrl: string;
}

export interface ForecastHour {
  time: string;
  temperature: number | null;
  symbolCode: SmhiSymbol | null;
  condition: string;
  precipitation: number | null;
  precipitationProbability: number | null;
  windSpeed: number | null;
  windDirection: number | null;
}

export interface ForecastDay {
  date: string; // YYYY-MM-DD
  minTemp: number | null;
  maxTemp: number | null;
  symbolCode: SmhiSymbol | null;
  condition: string;
  precipitationSum: number | null;
}

export interface WeatherBundle {
  now: WeatherNow;
  hourly: ForecastHour[];
  daily: ForecastDay[];
}

// ---------- News ----------

export interface NewsItem {
  id: string;
  title: string;
  link: string;
  pubDate: string | null; // ISO
  excerpt: string;
  source: string;
  sourceUrl: string;
  image?: string;
  category?: string;
}

export interface NewsSourceStatus {
  name: string;
  url: string;
  ok: boolean;
  count: number;
  error?: string;
}

export interface NewsFeed {
  generatedAt: string;
  items: NewsItem[];
  sources: NewsSourceStatus[];
}

// ---------- Events ----------

export type EventVerification = 'verified' | 'curated';

export interface LocalEvent {
  id: string;
  title: string;
  /** Event date if confidently parsed (ISO); null when only source text exists. */
  date: string | null;
  /** Human readable date/time as stated by source. */
  dateText: string | null;
  location: string | null;
  /** Source link. */
  link: string | null;
  source: string;
  sourceUrl: string;
  /** verified = from an official source feed; curated = manually added. */
  verification: EventVerification;
  category?: string;
  excerpt?: string;
  publishedAt?: string | null;
  /** Whether a real event date (not just publication date) was extracted. */
  hasParsedEventDate?: boolean;
}

export interface EventsFeed {
  generatedAt: string;
  events: LocalEvent[];
  sources: NewsSourceStatus[];
  /** Manually curated entries, clearly separated from verified source data. */
  curated: LocalEvent[];
}

// ---------- Traffic ----------

export interface TrafficIncident {
  id: string;
  title: string;
  description: string;
  location: string | null;
  severity: 'info' | 'warning' | 'alert';
  roadNumber: string | null;
  county: string | null;
  startTime: string | null;
  endTime: string | null;
  updatedAt: string | null;
  webLink: string | null;
  source: string;
  messageType: string | null;
}

export interface TrafficFeed {
  generatedAt: string;
  /** Whether a Trafikverket API key was configured when data was fetched. */
  hasApiKey: boolean;
  /** Whether the upstream fetch succeeded. */
  ok: boolean;
  error?: string;
  /** Instructions for obtaining a free key (shown when key missing). */
  keyHelp?: string;
  incidents: TrafficIncident[];
  source: string;
  sourceUrl: string;
  /** Optional traffic camera/links to official live info. */
  officialLinks: { name: string; url: string }[];
}

// ---------- Search ----------

export interface SearchResult {
  id: string;
  title: string;
  subtitle?: string;
  href: string;
  kind: 'page' | 'news' | 'event';
}

export type LoadState = 'loading' | 'success' | 'error' | 'empty';

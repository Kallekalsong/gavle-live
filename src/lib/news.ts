import { fetchJson, withBase } from './safeFetch';
import type { NewsFeed, NewsItem } from '@/types';

/** Load pre-aggregated news JSON (built server-side in CI to avoid CORS + caching). */
export async function fetchNews(): Promise<NewsFeed> {
  return fetchJson<NewsFeed>(withBase('data/news.json'), { timeoutMs: 10000, retries: 1 });
}

export function sortNews(items: NewsItem[]): NewsItem[] {
  return [...items].sort((a, b) => {
    const ta = a.pubDate ? new Date(a.pubDate).getTime() : 0;
    const tb = b.pubDate ? new Date(b.pubDate).getTime() : 0;
    return tb - ta;
  });
}

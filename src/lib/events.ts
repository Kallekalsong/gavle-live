import { fetchJson, withBase } from './safeFetch';
import type { EventsFeed, LocalEvent } from '@/types';

export async function fetchEvents(): Promise<EventsFeed> {
  return fetchJson<EventsFeed>(withBase('data/events.json'), { timeoutMs: 10000, retries: 1 });
}

export function upcomingFirst(events: LocalEvent[]): LocalEvent[] {
  const now = Date.now();
  return [...events].sort((a, b) => {
    const ta = a.date ? new Date(a.date).getTime() : Number.MAX_SAFE_INTEGER;
    const tb = b.date ? new Date(b.date).getTime() : Number.MAX_SAFE_INTEGER;
    const aFuture = ta >= now ? 0 : 1;
    const bFuture = tb >= now ? 0 : 1;
    if (aFuture !== bFuture) return aFuture - bFuture;
    return ta - tb;
  });
}

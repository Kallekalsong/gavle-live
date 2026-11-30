import { fetchJson, withBase } from './safeFetch';
import type { TrafficFeed } from '@/types';

export async function fetchTraffic(): Promise<TrafficFeed> {
  return fetchJson<TrafficFeed>(withBase('data/traffic.json'), { timeoutMs: 10000, retries: 1 });
}

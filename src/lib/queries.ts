import { useQuery } from '@tanstack/react-query';
import { fetchWeatherBundle } from './smhi';
import { fetchNews } from './news';
import { fetchEvents } from './events';
import { fetchTraffic } from './traffic';

export function useWeather() {
  return useQuery({
    queryKey: ['weather', 'smhi', 'gavle'],
    queryFn: ({ signal }) => fetchWeatherBundle(signal),
    staleTime: 5 * 60_000,
    gcTime: 30 * 60_000,
    refetchInterval: 10 * 60_000, // real-time-ish refresh every 10 min
    retry: 2,
  });
}

export function useNews() {
  return useQuery({
    queryKey: ['news'],
    queryFn: fetchNews,
    staleTime: 10 * 60_000,
    gcTime: 60 * 60_000,
    retry: 1,
  });
}

export function useEvents() {
  return useQuery({
    queryKey: ['events'],
    queryFn: fetchEvents,
    staleTime: 30 * 60_000,
    gcTime: 60 * 60_000,
    retry: 1,
  });
}

export function useTraffic() {
  return useQuery({
    queryKey: ['traffic'],
    queryFn: fetchTraffic,
    staleTime: 5 * 60_000,
    gcTime: 30 * 60_000,
    retry: 1,
  });
}

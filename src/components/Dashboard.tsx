import WeatherWidget from './WeatherWidget';
import EventsWidget from './EventsWidget';
import TrafficWidget from './TrafficWidget';
import NewsWidget from './NewsWidget';
import { LoadingState, ErrorState } from './ui/states';
import { upcomingFirst } from '@/lib/events';
import { sortNews } from '@/lib/news';
import type { WeatherBundle, LocalEvent, TrafficIncident, NewsItem } from '@/types';

export interface DashboardProps {
  weather?: WeatherBundle | null;
  weatherLoading?: boolean;
  weatherError?: string | null;
  onWeatherRetry?: () => void;
  events?: LocalEvent[];
  eventsLoading?: boolean;
  eventsError?: string | null;
  traffic?: TrafficIncident[];
  trafficLoading?: boolean;
  trafficError?: string | null;
  news?: NewsItem[];
  newsLoading?: boolean;
  newsError?: string | null;
}

function Card({ title, emoji, children, className = '' }: { title: string; emoji: string; children: React.ReactNode; className?: string }) {
  return (
    <article className={`card dashboard-card ${className}`}>
      <header className="dashboard-card-head"><h3><span aria-hidden="true">{emoji}</span> {title}</h3></header>
      {children}
    </article>
  );
}

export default function Dashboard(props: DashboardProps) {
  const {
    weather, weatherLoading, weatherError, onWeatherRetry,
    events = [], eventsLoading, eventsError,
    traffic = [], trafficLoading, trafficError,
    news = [], newsLoading, newsError,
  } = props;

  return (
    <section className="dashboard" aria-label="Vad som händer i Gävle">
      <div className="container">
        <header className="section-head">
          <div>
            <h2 className="section-title">Vad som händer i Gävle</h2>
            <p className="section-subtitle" style={{ marginBottom: 0 }}>Aktuell information från offentliga källor i realtid.</p>
          </div>
        </header>

        <div className="dashboard-grid">
          <div className="dashboard-weather">
            <WeatherWidget bundle={weather} loading={weatherLoading} error={weatherError} onRetry={onWeatherRetry} />
          </div>

          <Card title="Kommande event" emoji="📅" className="dashboard-events">
            {eventsLoading ? <LoadingState message="Hämtar event…" rows={2} />
              : eventsError ? <ErrorState title="Event kunde inte hämtas" message={eventsError} />
              : <EventsWidget events={upcomingFirst(events)} />}
          </Card>

          <Card title="Trafikinformation" emoji="🚗" className="dashboard-traffic">
            {trafficLoading ? <LoadingState message="Hämtar trafik…" rows={2} />
              : trafficError ? <ErrorState title="Trafik kunde inte hämtas" message={trafficError} />
              : <TrafficWidget incidents={traffic} />}
          </Card>

          <Card title="Lokala nyheter" emoji="📰" className="dashboard-news">
            {newsLoading ? <LoadingState message="Hämtar nyheter…" rows={2} />
              : newsError ? <ErrorState title="Nyheter kunde inte hämtas" message={newsError} />
              : <NewsWidget news={sortNews(news)} />}
          </Card>
        </div>
      </div>
    </section>
  );
}

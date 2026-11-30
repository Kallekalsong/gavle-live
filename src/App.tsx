import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Dashboard from './components/Dashboard';
import { LoadingState } from './components/ui/states';
import { OFFICIAL_LINKS } from './lib/sources';
import { useWeather, useEvents, useTraffic, useNews } from './lib/queries';
import { upcomingFirst } from './lib/events';
import { sortNews } from './lib/news';

const WeatherPage = lazy(() => import('./pages/Weather'));
const EventsPage = lazy(() => import('./pages/Events'));
const TrafficPage = lazy(() => import('./pages/Traffic'));
const NewsPage = lazy(() => import('./pages/News'));
const AboutPage = lazy(() => import('./pages/About'));
const PrivacyPage = lazy(() => import('./pages/Privacy'));
const SearchPage = lazy(() => import('./pages/Search'));
const NotFound = lazy(() => import('./pages/NotFound'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function HomePage() {
  const weather = useWeather();
  const events = useEvents();
  const traffic = useTraffic();
  const news = useNews();

  return (
    <>
      <Hero />
      <Dashboard
        weather={weather.data ?? null}
        weatherLoading={weather.isLoading}
        weatherError={weather.isError ? (weather.error instanceof Error ? weather.error.message : 'Väderdata kunde inte hämtas') : null}
        onWeatherRetry={() => weather.refetch()}
        events={events.data ? upcomingFirst(events.data.events) : []}
        eventsLoading={events.isLoading}
        eventsError={events.isError ? 'Event kunde inte hämtas' : null}
        traffic={traffic.data?.incidents ?? []}
        trafficLoading={traffic.isLoading}
        trafficError={traffic.isError ? 'Trafik kunde inte hämtas' : null}
        news={news.data ? sortNews(news.data.items) : []}
        newsLoading={news.isLoading}
        newsError={news.isError ? 'Nyheter kunde inte hämtas' : null}
      />

      <section className="section" aria-labelledby="useful-heading">
        <div className="container">
          <h2 id="useful-heading" className="section-title">Nyttiga officiella webbsidor</h2>
          <p className="section-subtitle">Snabblänkar till pålitliga källor för Gävle och regionen.</p>
          <div className="grid grid-auto">
            {OFFICIAL_LINKS.map((l) => (
              <a key={l.url} className="card interactive official-link" href={l.url} target="_blank" rel="noopener noreferrer">
                <span aria-hidden="true">↗</span> {l.name}
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default function App() {
  const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

  return (
    <BrowserRouter basename={basename}>
      <ScrollToTop />
      <Header />
      <main id="main" tabIndex={-1}>
        <Suspense fallback={<div className="container" style={{ padding: 'var(--space-12) 0' }}><LoadingState message="Laddar…" rows={2} /></div>}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/weather" element={<WeatherPage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/traffic" element={<TrafficPage />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

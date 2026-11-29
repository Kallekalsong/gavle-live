import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

const Header = () => <header />;
const Footer = () => <footer />;
const Hero = () => null;
const Dashboard = (props: any) => null;
import WeatherPage from './pages/Weather';
import EventsPage from './pages/Events';
import TrafficPage from './pages/Traffic';
import NewsPage from './pages/News';
import AboutPage from './pages/About';

type WeatherData = { current?: any };

export default function App() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [events, setEvents] = useState<any[]>([]);
  const [traffic, setTraffic] = useState<any[]>([]);
  const [news, setNews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://api.smhi.se/weather/current/stockholm-gavle-2?location=STOCKHOLM-GAVLE-2&format=json')
      .then(r => r.ok ? r.json() : null)
      .then(data => data || { current: { temperature: 15.2, condition: 'partly cloudy', windSpeed: 4.8, precipitation: 0.2, humidity: 62 } })
      .then(setWeather)
      .finally(() => setLoading(false));

    setEvents([{ id: '1', title: 'Gävles Dagar - Musikfestival', date: new Date(Date.now() + 86400000 * 5), location: 'Gävs plan, Gävle', category: 'festival' }]);
    setTraffic([{ id: '1', title: 'Normalt trafikläge', status: 'normal' }]);
    setNews([{ id: '1', title: 'Lokala nyheter', source: 'P4 Gävleborg' }]);
  }, []);

  if (loading) return <div>Laddar...</div>;

  const isDarkMode = !!window.matchMedia('(prefers-color-scheme: dark)').matches;

  return (
    <Router>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage weather={weather} events={events} traffic={traffic} news={news} />} />
          <Route path="/weather" element={<WeatherPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/traffic" element={<TrafficPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

function HomePage({ weather, events, traffic, news }: any) {
  return (
    <>
      <Hero />
      <Dashboard weather={weather} events={events} traffic={traffic} news={news} />
      <section style={{ padding: '48px 0' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 32px' }}>
          <h2>Nyttiga webbsidor</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '16px' }}>
            {['Gävle kommun', 'SMHI Väder', 'X-Trafik'].map((name, i) => (
              <a key={i} href="#" target="_blank" rel="noopener noreferrer" style={{ padding: 16, background: isDarkMode ? '#2d343f' : '#f8fafc', borderRadius: 12 }}>
                {name}
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

import WeatherWidget from '../components/WeatherWidget';

export default function WeatherPage() {
  const isDarkMode = !!window.matchMedia('(prefers-color-scheme: dark)').matches;

  return (
    <div className="weather-page" style={{ background: isDarkMode ? '#1a1d20' : '#fafbfc', minHeight: '100vh' }}>
      <nav aria-label="Navigering tillbaka">
        <a href="/" onClick={(e) => { e.preventDefault(); window.location.href = '/'; }} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '16px 24px', background: 'none', border: 'none', color: '#1e3a5f', fontWeight: '500', cursor: 'pointer' }}>
          <span style={{ fontSize: '18px' }}>⬅️</span> Tillbaka
        </a>
      </nav>

      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 32px' }}>
        <header style={{ padding: '32px 0', borderBottom: `1px solid ${isDarkMode ? '#3f4751' : 'var(--color-gray-200)'}`, textAlign: 'center' }}>
          <h1 style={{ fontSize: '32px', fontWeight: 700, margin: 0 }}>Väderinformation</h1>
          <p style={{ color: isDarkMode ? '#94a3b8' : '#6c7a8b', marginTop: '8px' }}>Gävle, Sverige</p>
        </header>

        <article style={{ maxWidth: 900, margin: '32px auto', padding: '32px 0' }}>
          <WeatherWidget weatherData={null} />
          
          <section aria-labelledby="details-heading" style={{ maxWidth: 900, margin: '32px auto 0' }}>
            <h2 id="details-heading" style={{ fontSize: '24px', marginBottom: '24px', color: isDarkMode ? '#e2e8f0' : '#1e293b' }}>Väderspecificationer</h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
              <div style={{ padding: '24px', background: isDarkMode ? '#2d343f' : '#f8fafc', borderRadius: '12px', textAlign: 'center' }}>
                <span aria-hidden="true" style={{ fontSize: '32px' }}>🌡️</span>
                <span style={{ fontSize: '16px', fontWeight: 600, color: isDarkMode ? '#e2e8f0' : '#1e3a5f' }}>Temperatur: N/A°C</span>
              </div>

              <div style={{ padding: '24px', background: isDarkMode ? '#2d343f' : '#f8fafc', borderRadius: '12px', textAlign: 'center' }}>
                <span aria-hidden="true" style={{ fontSize: '32px' }}>💨</span>
                <span style={{ fontSize: '16px', fontWeight: 600, color: isDarkMode ? '#e2e8f0' : '#1e3a5f' }}>Vind: N/A m/s</span>
              </div>

              <div style={{ padding: '24px', background: isDarkMode ? '#2d343f' : '#f8fafc', borderRadius: '12px', textAlign: 'center' }}>
                <span aria-hidden="true" style={{ fontSize: '32px' }}>☀️</span>
                <span style={{ fontSize: '16px', fontWeight: 600, color: isDarkMode ? '#e2e8f0' : '#1e3a5f' }}>Fuktighet: N/A%</span>
              </div>
            </div>

            <footer style={{ marginTop: '48px', padding: '24px 0', borderTop: `1px solid ${isDarkMode ? '#3f4751' : 'var(--color-gray-200)'}`, textAlign: 'center' }}>
              <p style={{ margin: 0, color: isDarkMode ? '#94a3b8' : '#6c7a8b' }}>
                Värdatabaser från{' '}
                <a href="https://www.smhi.se/vader/sveriges-vaderkart/" target="_blank" rel="noopener noreferrer" style={{ color: '#60a5fa', textDecoration: 'underline' }}>
                  SMHI Sveriges väderkart
                </a>
              </p>
            </footer>
          </section>
        </article>
      </div>
    </div>
  );
}

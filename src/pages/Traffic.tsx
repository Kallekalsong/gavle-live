import TrafficWidget from '../components/TrafficWidget';

export default function TrafficPage() {
  const isDarkMode = !!window.matchMedia('(prefers-color-scheme: dark)').matches;

  return (
    <div className="traffic-page" style={{ background: isDarkMode ? '#1a1d20' : '#fafbfc', minHeight: '100vh' }}>
      <nav aria-label="Navigering tillbaka">
        <a href="/" onClick={(e) => { e.preventDefault(); window.location.href = '/'; }} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '16px 24px', background: 'none', border: 'none', color: '#1e3a5f', fontWeight: '500', cursor: 'pointer' }}>
          <span style={{ fontSize: '18px' }}>⬅️</span> Tillbaka
        </a>
      </nav>

      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 32px' }}>
        <header style={{ textAlign: 'center', padding: '48px 0', borderBottom: `1px solid ${isDarkMode ? '#3f4751' : 'var(--color-gray-200)'}` }}>
          <h1 style={{ fontSize: 'clamp(32px, 6vw, 48px)', fontWeight: 800, margin: 0, color: isDarkMode ? '#e2e8f0' : '#1e293b' }}>Trafikinformation</h1>
          <p style={{ color: isDarkMode ? '#94a3b8' : '#6c7a8b', fontSize: '20px', marginTop: '12px' }}>Håll dig uppdaterad om väg- och banläggningar</p>
        </header>

        <section aria-labelledby="map-heading" style={{ marginBottom: '32px' }}>
          <h2 id="map-heading" style={{ fontSize: '14px', color: isDarkMode ? '#94a3b8' : '#6c7a8b' }}>Vägnät (plats håller)</h2>
        </section>

        <TrafficWidget traffic={[]} />

        <footer className="traffic-footer" style={{ marginTop: 'auto', padding: '32px 0', borderTop: `1px solid ${isDarkMode ? '#3f4751' : 'var(--color-gray-200)'}`, textAlign: 'center' }}>
          <p style={{ color: isDarkMode ? '#94a3b8' : '#6c7a8b', fontSize: '14px' }}>
            För aktuell information om resor i hela Sverige besök{' '}
            <a href="https://www.x-trafik.se" target="_blank" rel="noopener noreferrer" style={{ color: '#60a5fa' }}>X-Trafik</a>
          </p>
        </footer>
      </div>
    </div>
  );
}

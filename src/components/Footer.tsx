export default function Footer() {
  const isDarkMode = !!window.matchMedia('(prefers-color-scheme: dark)').matches;

  return (
    <footer style={{ backgroundColor: isDarkMode ? '#1a1d20' : '#0f172a', color: '#fff', padding: '64px 0', marginTop: '64px' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '32px', marginBottom: '32px' }}>
          <div>
            <a href="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '24px', fontWeight: 600, marginBottom: '16px', textDecoration: 'none', color: '#fff' }}>
              <span style={{ background: 'linear-gradient(135deg, #1e3a5f 0%, #9c8cd6 100%)', padding: '8px 12px', borderRadius: '24px', fontWeight: 700 }}>GL</span>
              Gävle Live
            </a>
            <p style={{ color: '#bdc3c9', fontSize: '16px', lineHeight: '1.6' }}>En modern informationsplattform för Gävle och regionen.</p>
          </div>

          <div style={{ flex: 1 }}>
            <h4 style={{ color: '#fff', marginBottom: '16px' }}>Sektioner</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li><a href="/weather" style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none', display: 'block', marginBottom: '8px' }}>Väder</a></li>
              <li><a href="/events" style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none', display: 'block', marginBottom: '8px' }}>Event</a></li>
              <li><a href="/traffic" style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none', display: 'block', marginBottom: '8px' }}>Trafik</a></li>
              <li><a href="/news" style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none', display: 'block', marginBottom: '8px' }}>Nyheter</a></li>
            </ul>
          </div>

          <div style={{ flex: 1 }}>
            <h4 style={{ color: '#fff', marginBottom: '16px' }}>Om oss</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li><a href="/about" style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none', display: 'block', marginBottom: '8px' }}>Om oss</a></li>
              <li><a href="#" style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none', display: 'block', marginBottom: '8px' }}>Integritetspolicy</a></li>
            </ul>
          </div>
        </div>

        <div style={{ padding: '24px 0', borderTop: '1px solid rgba(255,255,255,0.1)', textAlign: 'center', fontSize: '14px', opacity: 0.8 }}>
          <p>© {new Date().getFullYear()} Gävle Live. Alla rättigheter reserverade.</p>
        </div>
      </div>
    </footer>
  );
}

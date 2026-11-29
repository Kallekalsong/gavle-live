export default function Header() {
  const isDarkMode = !!window.matchMedia('(prefers-color-scheme: dark)').matches;

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 200,
      background: isDarkMode ? '#1a1d20' : 'var(--color-white)',
      borderBottom: isDarkMode ? '1px solid #3f4751' : '1px solid var(--color-gray-200)',
      boxShadow: '0 1px 4px rgba(0,0,0,0.1)'
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <a href="/" style={{ color: isDarkMode ? '#e2e8f0' : '#1e3a5f', textDecoration: 'none' }}>
          <span style={{ background: 'linear-gradient(135deg, #1e3a5f 0%, #9c8cd6 100%)', color: '#fff', padding: '8px 16px', borderRadius: '24px', fontWeight: 700 }}>GL</span>
        </a>

        <nav style={{ display: 'flex', gap: '24px', marginBottom: 0 }}>
          <a href="/" onClick={(e) => { e.preventDefault(); window.location.href = '/'; }} style={{ color: isDarkMode ? '#e2e8f0' : '#6c7a8b', fontWeight: 500, fontSize: '18px', textDecoration: 'none' }}>Hem</a>
          <a href="/weather" style={{ color: isDarkMode ? '#94a3b8' : '#6c7a8b', fontWeight: 500, fontSize: '18px', textDecoration: 'none' }}>Väder</a>
          <a href="/events" style={{ color: isDarkMode ? '#94a3b8' : '#6c7a8b', fontWeight: 500, fontSize: '18px', textDecoration: 'none' }}>Event</a>
          <a href="/traffic" style={{ color: isDarkMode ? '#94a3b8' : '#6c7a8b', fontWeight: 500, fontSize: '18px', textDecoration: 'none' }}>Trafik</a>
          <a href="/news" style={{ color: isDarkMode ? '#94a3b8' : '#6c7a8b', fontWeight: 500, fontSize: '18px', textDecoration: 'none' }}>Nyheter</a>
          <a href="/about" style={{ color: isDarkMode ? '#94a3b8' : '#6c7a8b', fontWeight: 500, fontSize: '18px', textDecoration: 'none' }}>Om oss</a>
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <button aria-label="Sök"><span style={{ fontSize: '20px' }}>🔍</span></button>
          <button onClick={() => document.body.classList.toggle('dark')} aria-label={`Tema`}><span style={{ fontSize: '20px' }}>{isDarkMode ? '☀️' : '🌙'}</span></button>
          <button aria-label="Meny"><span style={{ fontSize: '24px' }}>☰</span></button>
        </div>
      </div>
    </header>
  );
}

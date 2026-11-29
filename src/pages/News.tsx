import NewsWidget from '../components/NewsWidget';

export default function NewsPage() {
  const isDarkMode = !!window.matchMedia('(prefers-color-scheme: dark)').matches;

  return (
    <div className="news-page" style={{ background: isDarkMode ? '#1a1d20' : '#fafbfc', minHeight: '100vh' }}>
      <nav aria-label="Navigering tillbaka">
        <a href="/" onClick={(e) => { e.preventDefault(); window.location.href = '/'; }} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '16px 24px', background: 'none', border: 'none', color: '#1e3a5f', fontWeight: '500', cursor: 'pointer' }}>
          <span style={{ fontSize: '18px' }}>⬅️</span> Tillbaka
        </a>
      </nav>

      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 32px' }}>
        <header style={{ textAlign: 'center', padding: '48px 0', borderBottom: `1px solid ${isDarkMode ? '#3f4751' : 'var(--color-gray-200)'}` }}>
          <h1 style={{ fontSize: 'clamp(32px, 6vw, 48px)', fontWeight: 800, margin: 0, color: isDarkMode ? '#e2e8f0' : '#1e293b' }}>Lokala nyheter</h1>
          <p style={{ color: isDarkMode ? '#94a3b8' : '#6c7a8b', fontSize: '20px', marginTop: '12px' }}>Följ med på det senaste från Gävle och omnejd</p>
        </header>

        <NewsWidget news={[]} />

        <section aria-labelledby="rss-heading" style={{ marginTop: '48px', padding: '32px', background: isDarkMode ? '#2d343f' : '#f1f5f9', borderRadius: '12px' }}>
          <h2 id="rss-heading" style={{ fontSize: '20px', marginBottom: '16px', color: isDarkMode ? '#e2e8f0' : '#1e293b' }}>Håll dig uppdaterad via RSS</h2>
          <p style={{ color: isDarkMode ? '#94a3b8' : '#6c7a8b', marginBottom: '16px' }}>Lägg till följande källor i din RSS-läsare:</p>
          
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            <a href="https://www.gavle.se/rss.xml" target="_blank" rel="noopener noreferrer" style={{ fontSize: '14px', color: '#60a5fa' }}>📰 Gävle kommun - RSS</a>
            <span aria-hidden="true" style={{ margin: '0 8px' }}>•</span>
            <a href="https://sverigesradio.se/sida/rssfeed.aspx?programid=39&sid=3847156195" target="_blank" rel="noopener noreferrer" style={{ fontSize: '14px', color: '#60a5fa' }}>📻 P4 Gävleborg - RSS</a>
          </div>
        </section>
      </div>
    </div>
  );
}

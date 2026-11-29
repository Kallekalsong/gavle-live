export default function NewsWidget({ news = [] }: any) {
  const isDarkMode = !!window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (news.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '32px', background: isDarkMode ? '#2d343f' : '#f8fafc', borderRadius: '12px' }}>
        <p>Ingen ny information just nu.</p>
      </div>
    );
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
      {news.map((item: any) => (
        <article key={item.id || item.link} style={{ background: isDarkMode ? '#2d343f' : '#fff', borderRadius: '12px', padding: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
          <h4 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '8px' }}>{item.title}</h4>
          
          <p style={{ fontSize: '14px', margin: 0, color: isDarkMode ? '#94a3b8' : '#6c7a8b' }}>
            {item.excerpt}
          </p>

          <footer style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px' }}>
            <span style={{ fontSize: '12px', color: isDarkMode ? '#64748b' : '#94a3b8' }}>{item.source}</span>
            <a href={item.link} target="_blank" rel="noopener noreferrer" style={{ fontSize: '14px', color: '#1e3a5f' }}>Läs mer →</a>
          </footer>
        </article>
      ))}
    </div>
  );
}

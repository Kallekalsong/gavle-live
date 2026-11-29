export default function TrafficWidget({ traffic = [] }: any) {
  const isDarkMode = !!window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (traffic.length === 0) {
    return (
      <div style={{ padding: '24px', textAlign: 'center' }}>
        <p>Normalt trafikläge i Gävle.</p>
        <a href="https://www.trafikverket.se" target="_blank" rel="noopener noreferrer" style={{ color: '#60a5fa' }}>🔗 Trafikverket</a>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {traffic.map((item: any) => (
        <div key={item.id} style={{ 
          background: isDarkMode ? '#2d343f' : '#fff',
          borderRadius: '12px',
          padding: '16px',
          borderLeft: `4px solid ${item.status === 'alert' ? '#ef4444' : item.status === 'info' ? '#3b82f6' : '#10b981'}`,
          boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
        }}>
          <div style={{ display: 'flex', gap: '12px' }}>
            <span>{item.status === 'alert' ? '⚠️' : item.status === 'info' ? 'ℹ️' : '✅'}</span>
            <div style={{ flex: 1 }}>
              <h4 style={{ fontSize: '16px', fontWeight: 600 }}>{item.title}</h4>
              
              {item.location && (
                <p style={{ margin: '4px 0 8px', fontSize: '14px', color: isDarkMode ? '#94a3b8' : '#6c7a8b' }}>📍 {item.location}</p>
              )}
              
              {item.description && (
                <p style={{ margin: 0, fontSize: '14px', color: isDarkMode ? '#94a3b8' : '#6c7a8b', lineHeight: 1.5 }}>
                  {item.description}
                </p>
              )}

              {item.end_time && (
                <div style={{ marginTop: '8px', fontSize: '12px', color: isDarkMode ? '#64748b' : '#94a3b8' }}>
                  🕐 Ca {new Date(item.end_time).toLocaleTimeString('sv-SE', { hour: '2-digit', minute: '2-digit' })}
                </div>
              )}
            </div>

            {item.website && (
              <a href={item.website} target="_blank" rel="noopener noreferrer">Läs mer →</a>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function EventsWidget({ events }: any) {
  const isDarkMode = !!window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (events.length === 0) {
    return <div style={{ textAlign: 'center', padding: '32px' }}>Ingen information om kommande event just nu.</div>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {events.map((event: any) => (
        <div key={event.id} style={{ 
          background: isDarkMode ? '#2d343f' : '#fff',
          borderRadius: '12px',
          overflow: 'hidden',
          boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
        }}>
          <div style={{ padding: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ flex: 1 }}>
                <span className="category-badge" style={{ 
                  fontSize: '10px', 
                  padding: '4px 8px', 
                  borderRadius: '20px',
                  background: event.category === 'festival' ? '#ef4444' : event.category?.toUpperCase() || '#6b7280'
                }}>{event.category?.toUpperCase()}</span>
                
                <h4 style={{ fontSize: '18px', fontWeight: 600, margin: '8px 0 0' }}>{event.title}</h4>
              </div>

              <div style={{ textAlign: 'right' }}>
                <span>{event.date.toLocaleDateString('sv-SE', { day: 'numeric', month: 'short' })}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

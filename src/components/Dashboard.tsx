const Dashboard = ({ weather, events = [], traffic = [], news = [] }: any) => {
  const isDarkMode = !!window.matchMedia('(prefers-color-scheme: dark)').matches;

  return (
    <section style={{ padding: '48px 0', background: isDarkMode ? '#1a1d20' : '#f8fafc' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 32px' }}>
        <header style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: 'clamp(24px, 6vw, 32px)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px', color: isDarkMode ? '#e2e8f0' : '#1e293b' }}>
            Vad som händer i Gävle
          </h2>
        </header>

        {weather && (
          <article style={{ 
            background: isDarkMode ? '#2d343f' : '#fff',
            borderRadius: '16px', 
            padding: '24px',
            marginBottom: '32px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 600, color: isDarkMode ? '#e2e8f0' : '#1e3a5f' }}>🌤️ Väder i Gävle</h3>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'auto auto', gap: '16px', alignItems: 'center' }}>
              <div style={{ fontSize: '5rem', fontWeight: 800, color: '#fff' }}>{weather.current.temperature.toFixed(1)}°</div>
              
              <div style={{ textAlign: 'left' }}>
                <p style={{ fontSize: '24px', margin: 0 }}>{weather.current.condition}</p>
                <p style={{ fontSize: '18px', color: isDarkMode ? '#94a3b8' : '#6c7a8b' }}>
                  Vind: {weather.current.windSpeed.toFixed(1)} m/s • Fuktighet: {weather.current.humidity}%
                </p>
              </div>
            </div>

            <div style={{ marginTop: '20px', padding: '16px', background: isDarkMode ? '#1e1e1e' : '#f1f5f9', borderRadius: '12px' }}>
              <p style={{ fontSize: '14px', color: isDarkMode ? '#94a3b8' : '#64748b' }}>SMHI Väderdata</p>
              <a href="https://www.smhi.se/vader/sveriges-vaderkart/" target="_blank" rel="noopener noreferrer" style={{ color: '#60a5fa', textDecoration: 'underline' }}>SMHI Väder</a>
            </div>
          </article>
        )}

        <article style={{ 
          background: isDarkMode ? '#2d343f' : '#fff',
          borderRadius: '16px', 
          padding: '24px',
          marginBottom: '32px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '20px', fontWeight: 600, color: isDarkMode ? '#e2e8f0' : '#1e3a5f' }}>📅 Kommande Event</h3>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '16px' }}>
            {events.map((event: any) => (
              <div key={event.id} style={{ padding: '16px', background: isDarkMode ? '#1e1e1e' : '#f8fafc', borderRadius: '12px' }}>
                <h4 style={{ fontSize: '16px', marginBottom: '8px', color: isDarkMode ? '#e2e8f0' : '#0f172a' }}>{event.title}</h4>
                <p style={{ fontSize: '14px', margin: 0, color: isDarkMode ? '#94a3b8' : '#6c7a8b' }}>{event.date.toLocaleDateString('sv-SE')}</p>
              </div>
            ))}
          </div>

          {events.length === 0 && (
            <p style={{ textAlign: 'center', color: isDarkMode ? '#94a3b8' : '#6c7a8b' }}>Ingen information om kommande event just nu.</p>
          )}

          <div style={{ marginTop: '16px', padding: '12px', background: isDarkMode ? '#1e1e1e' : '#f1f5f9', borderRadius: '8px', textAlign: 'center' }}>
            <a href="https://www.gavle.se/kultur/" target="_blank" rel="noopener noreferrer" style={{ color: '#60a5fa' }}>📍 Gävles kulturhemsida</a>
          </div>
        </article>

        <article style={{ 
          background: isDarkMode ? '#2d343f' : '#fff',
          borderRadius: '16px', 
          padding: '24px',
          marginBottom: '32px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '20px', fontWeight: 600, color: isDarkMode ? '#e2e8f0' : '#1e3a5f' }}>🚗 Trafikinformation</h3>
          </div>

          {traffic.length > 0 ? (
            <p style={{ color: isDarkMode ? '#94a3b8' : '#6c7a8b', lineHeight: '1.6' }}>{traffic[0].description || traffic[0].title}</p>
          ) : (
            <p style={{ textAlign: 'center', color: isDarkMode ? '#94a3b8' : '#6c7a8b' }}>Normalt trafikläge</p>
          )}

          <div style={{ marginTop: '16px', padding: '12px', background: isDarkMode ? '#1e1e1e' : '#f1f5f9', borderRadius: '8px' }}>
            <a href="https://www.trafikverket.se" target="_blank" rel="noopener noreferrer" style={{ color: '#60a5fa' }}>🔗 Trafikverket</a>
          </div>
        </article>

        <article style={{ 
          background: isDarkMode ? '#2d343f' : '#fff',
          borderRadius: '16px', 
          padding: '24px',
          marginBottom: '32px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '20px', fontWeight: 600, color: isDarkMode ? '#e2e8f0' : '#1e3a5f' }}>📰 Lokala Nyheter</h3>
          </div>

          {news.length > 0 && (
            <article style={{ marginBottom: '16px' }}>
              <h4 style={{ fontSize: '16px', marginBottom: '8px' }}>{news[0].title}</h4>
              <p style={{ fontSize: '14px', margin: 0, color: isDarkMode ? '#94a3b8' : '#6c7a8b' }}>
                {news[0].excerpt} • {news[0].source}
              </p>
            </article>
          )}

          <div style={{ padding: '12px', background: isDarkMode ? '#1e1e1e' : '#f1f5f9', borderRadius: '8px' }}>
            <a href="https://www.gavle.se/" target="_blank" rel="noopener noreferrer" style={{ color: '#60a5fa' }}>🏛️ Gävles officiella hemsida</a>
          </div>
        </article>
      </div>
    </section>
  );
};

export { Dashboard };
export default Dashboard;

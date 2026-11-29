export default function AboutPage() {
  const isDarkMode = !!window.matchMedia('(prefers-color-scheme: dark)').matches;

  return (
    <div className="about-page" style={{ background: isDarkMode ? '#1a1d20' : '#fafbfc', minHeight: '100vh' }}>
      <div style={{ height: 300, overflow: 'hidden', borderRadius: '0 0 24px 24px' }}>
        <div style={{ 
          width: '100%', 
          height: '100%', 
          background: `linear-gradient(180deg, ${isDarkMode ? '#3f4751' : '#1e3a5f'} 0%, ${isDarkMode ? '#2d343f' : '#fafbfc'} 100%)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <h1 style={{ fontSize: '3rem', fontWeight: 800, color: isDarkMode ? '#e2e8f0' : '#fff', textShadow: '0 4px 12px rgba(0,0,0,0.2)' }}>Om Gävle Live</h1>
        </div>
      </div>

      <article style={{ maxWidth: 800, margin: '0 auto', padding: '32px' }}>
        <h2 style={{ marginTop: '32px', marginBottom: '16px', fontSize: '24px', color: isDarkMode ? '#e2e8f0' : '#1e293b' }}>Vad är Gävle Live?</h2>
        <p style={{ color: isDarkMode ? '#94a3b8' : '#6c7a8b', lineHeight: 1.7, marginBottom: '24px' }}>
          Gävle Live är en moderna informationsplattform för Gävle kommun och region. 
          Vår mission är att samla all relevant information om vad som händer lokalt, 
          väder, trafik och nyheter på ett enkelt och användarvänligt sätt.
        </p>
        
        <h3 style={{ marginTop: '32px', marginBottom: '16px', fontSize: '20px' }}>Vår vision</h3>
        <p style={{ color: isDarkMode ? '#94a3b8' : '#6c7a8b', lineHeight: 1.7, marginBottom: '24px' }}>
          Att göra Gävle lättillgänglig för både invånare och besökare genom att 
          erbjuda snabb tillgång till praktisk information, evenemang och lokala nyheter.
        </p>

        <h3 style={{ marginTop: '24px', marginBottom: '16px', fontSize: '20px' }}>Vad vi erbjuder</h3>
        <ul style={{ paddingLeft: '24px', listStyle: 'none' }}>
          {['Realtime väderinformation från SMHI', 'Trafikuppdateringar från Trafikverket', 'Kommande evenemang och festivaler', 'Lokala nyheter från betrodda källor'].map((item, i) => (
            <li key={i} style={{ marginBottom: '12px', color: isDarkMode ? '#94a3b8' : '#6c7a8b' }}>{item}</li>
          ))}
        </ul>
      </article>

      <footer style={{ textAlign: 'center', padding: '48px 0' }}>
        <h3 style={{ marginBottom: '16px' }}>Samverkan</h3>
        <p style={{ color: isDarkMode ? '#64748b' : '#94a3b8' }}>Gävle Live drivs med stöd från lokala företag och organisationer i Gävle.</p>
        
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginTop: '32px' }}>
          <a href="https://www.gavle.se" target="_blank" rel="noopener noreferrer" style={{ fontSize: '20px' }}>🏛️ Gävle kommun</a>
          <span aria-hidden="true" style={{ margin: '0 8px' }}>•</span>
          <a href="https://www.smhi.se" target="_blank" rel="noopener noreferrer" style={{ fontSize: '20px' }}>☀️ SMHI</a>
          <span aria-hidden="true" style={{ margin: '0 8px' }}>•</span>
          <a href="https://www.trafikverket.se" target="_blank" rel="noopener noreferrer" style={{ fontSize: '20px' }}>🚗 Trafikverket</a>
        </div>

        <p style={{ marginTop: '48px', fontSize: '14px', color: isDarkMode ? '#475569' : '#cbd5e1' }}>© 2024 Gävle Live. Alla rättigheter reserverade.</p>
      </footer>
    </div>
  );
}

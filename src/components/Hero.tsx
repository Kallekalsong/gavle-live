import { Search, MapPin, Calendar } from 'lucide-react';

const Hero = () => {
  const isDarkMode = !!window.matchMedia('(prefers-color-scheme: dark)').matches;

  return (
    <section style={{ 
      padding: '128px 0',
      background: `linear-gradient(180deg, ${isDarkMode ? '#1a1d20' : '#fafbfc'} 0%, ${isDarkMode ? '#2d343f' : '#ffffff'} 60%, ${isDarkMode ? '#1a1d20' : '#ffffff'} 100%)`
    }}>
      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 32px' }}>
        <div>
          <h1 style={{ 
            fontSize: 'clamp(48px, 10vw, 72px)', 
            fontWeight: 800, 
            marginBottom: '24px',
            color: '#fff',
            lineHeight: 1.1
          }}>
            Välkommen till <span style={{ background: 'linear-gradient(135deg, #1e3a5f 0%, #9c8cd6 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Gävle Live</span>
          </h1>

          <div style={{ display: 'flex', gap: '32px', marginBottom: '32px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Calendar size={20} color="#fff" />
              <span>{new Date().toLocaleDateString('sv-SE', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MapPin size={20} color="#fff" />
              <span>Gävle, Sverige</span>
            </div>
          </div>

          <div style={{ marginBottom: '32px' }}>
            <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', background: isDarkMode ? '#1e1e1e' : '#fff', borderRadius: '9999px', padding: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
              <input type="search" placeholder="Sök händelser..." style={{ flex: 1, border: 'none', padding: '12px 24px', fontSize: '16px', outline: 'none' }} />
              <button type="submit"><Search size={20} color="#fff" /></button>
            </form>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', maxWidth: 600 }}>
            {[['142k+', 'Invånare'], ['500+', 'Event/år'], ['273km', 'Från Stockholm']].map(([val, label], i) => (
              <div key={i} style={{ textAlign: 'center', padding: '24px', background: isDarkMode ? '#1e1e1e' : '#f8fafc', borderRadius: '12px' }}>
                <span style={{ fontSize: '2rem', fontWeight: 800, color: '#fff' }}>{val}</span>
                <span style={{ fontSize: '12px', textTransform: 'uppercase', color: isDarkMode ? '#64748b' : '#94a3b8', marginTop: '4px' }}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <svg style={{ position: 'absolute', bottom: '-1px', left: 0, width: '100%', height: 150 }}>
        <path fill={isDarkMode ? '#1a1d20' : '#f0f2f5'} d="M0,64L72,63.8C144,63.3,288,62.5,392,63.7L720,65.7C848,67.2,924,72,1024,76.8V320H976C872,320,768,320,664,320L224,320L0,320Z" />
      </svg>
    </section>
  );
};

export { Hero };
export default Hero;

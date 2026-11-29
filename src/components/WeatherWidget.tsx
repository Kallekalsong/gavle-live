export default function WeatherWidget({ weatherData }: any) {
  const isDarkMode = !!window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (!weatherData?.current) return null;

  const getConditionIcon = (condition: string) => {
    if (condition.includes('clear') || condition.includes('sunny')) return '☀️';
    if (condition.includes('cloud')) return '⛅';
    if (condition.includes('rain') || condition.includes('drizzle')) return '🌧️';
    if (condition.includes('snow')) return '❄️';
    return '⛅';
  };

  return (
    <div style={{ display: 'grid', gap: '24px' }}>
      <div style={{ 
        display: 'flex',
        alignItems: 'center',
        gap: '64px',
        padding: '32px',
        background: 'linear-gradient(135deg, #1e3a5f 0%, #5d76b8 100%)',
        color: '#fff',
        borderRadius: '16px'
      }}>
        <div style={{ flex: 2 }}>
          <span style={{ fontSize: '5rem', fontWeight: 800 }}>{weatherData.current.temperature.toFixed(1)}°</span>
          <span style={{ display: 'block', fontSize: '14px', textTransform: 'uppercase', opacity: 0.8 }}>Celsius</span>
        </div>

        <div style={{ flex: 1, textAlign: 'center' }}>
          <span aria-hidden="true">{getConditionIcon(weatherData.current.condition)}</span>
          <p style={{ margin: '8px 0 0', opacity: 0.9 }}>{weatherData.current.condition}</p>
        </div>

        <div style={{ flex: 1, textAlign: 'right' }}>
          <p>Vindhastighet: {weatherData.current.windSpeed.toFixed(1)} m/s</p>
          <p>Fuktighet: {weatherData.current.humidity}%</p>
        </div>

        <div style={{ flex: 1, textAlign: 'left' }}>
          <span role="img" aria-label="Sverige">🇸🇪</span>
          <span>Gävle, Sverige</span>
        </div>
      </div>

      <footer style={{ padding: '16px 32px', background: isDarkMode ? '#2d343f' : '#f1f5f9', borderRadius: '12px', textAlign: 'center' }}>
        <a href="https://www.smhi.se/vader/sveriges-vaderkart/" target="_blank" rel="noopener noreferrer" style={{ color: '#60a5fa' }}>SMHI Väder</a>
      </footer>
    </div>
  );
}

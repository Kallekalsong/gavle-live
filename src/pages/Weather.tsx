import { Link } from 'react-router-dom';
import { ArrowLeft, Droplets, Wind, Gauge, Thermometer, CloudRain, MapPin } from 'lucide-react';
import WeatherWidget from '@/components/WeatherWidget';
import { WeatherIcon } from '@/components/WeatherIcon';
import { LoadingState, ErrorState } from '@/components/ui/states';
import { useWeather } from '@/lib/queries';
import { formatNumber, formatTime, formatDate, weekdayName, windDirectionLabel, windDirectionLong } from '@/lib/format';

export default function WeatherPage() {
  const { data, isLoading, isError, error, refetch, isFetching } = useWeather();

  return (
    <div className="page weather-page">
      <div className="container">
        <nav aria-label="Brödsmula"><Link to="/" className="back-link"><ArrowLeft size={16} aria-hidden="true" /> Till startsidan</Link></nav>

        <header className="page-header">
          <h1>Väderinformation</h1>
          <p><MapPin size={16} aria-hidden="true" style={{ display: 'inline', verticalAlign: '-2px' }} /> Gävle, Sverige · Officiell väderdata från SMHI Open Data</p>
        </header>

        {isLoading && <LoadingState message="Hämtar väder från SMHI…" rows={2} />}
        {isError && <ErrorState title="Väderdata kunde inte hämtas" message={error instanceof Error ? error.message : 'Okänt fel'} onRetry={() => refetch()} />}

        {data && (
          <div className="fade-in" aria-busy={isFetching}>
            <WeatherWidget bundle={data} />

            <section aria-labelledby="details-heading" className="weather-details">
              <h2 id="details-heading" className="section-title">Väderspecifikationer</h2>
              <div className="grid grid-auto">
                <div className="card detail-tile">
                  <Thermometer size={24} aria-hidden="true" className="tile-icon" />
                  <span className="tile-label">Temperatur</span>
                  <strong>{formatNumber(data.now.temperature, 1)}°C</strong>
                  {data.now.observedTemperature != null && <span className="tile-sub">Mätt: {formatNumber(data.now.observedTemperature, 1)}°C</span>}
                </div>
                <div className="card detail-tile">
                  <Wind size={24} aria-hidden="true" className="tile-icon" />
                  <span className="tile-label">Vind</span>
                  <strong>{formatNumber(data.now.windSpeed, 1)} m/s</strong>
                  <span className="tile-sub">{windDirectionLabel(data.now.windDirection)} {windDirectionLong(data.now.windDirection)}{data.now.windGust != null ? ` · Byar ${formatNumber(data.now.windGust, 1)} m/s` : ''}</span>
                </div>
                <div className="card detail-tile">
                  <CloudRain size={24} aria-hidden="true" className="tile-icon" />
                  <span className="tile-label">Nederbörd</span>
                  <strong>{formatNumber(data.now.precipitation ?? 0, 1)} mm</strong>
                  {data.now.precipitationProbability != null && <span className="tile-sub">Sannolikhet {formatNumber(data.now.precipitationProbability)}%</span>}
                </div>
                <div className="card detail-tile">
                  <Droplets size={24} aria-hidden="true" className="tile-icon" />
                  <span className="tile-label">Fuktighet</span>
                  <strong>{data.now.humidity != null ? formatNumber(data.now.humidity) + '%' : '–'}</strong>
                </div>
                <div className="card detail-tile">
                  <Gauge size={24} aria-hidden="true" className="tile-icon" />
                  <span className="tile-label">Lufttryck</span>
                  <strong>{data.now.pressure != null ? formatNumber(data.now.pressure) + ' hPa' : '–'}</strong>
                </div>
                <div className="card detail-tile">
                  <WeatherIcon symbolCode={data.now.symbolCode} size={24} />
                  <span className="tile-label">Väder</span>
                  <strong>{data.now.condition}</strong>
                </div>
              </div>
            </section>

            <section aria-labelledby="hourly-heading" className="weather-section">
              <h2 id="hourly-heading" className="section-title">Timvis prognos</h2>
              <div className="hourly-scroll">
                <ul className="hourly-list">
                  {data.hourly.slice(0, 24).map((h) => (
                    <li key={h.time} className="hourly-item">
                      <span className="hourly-time">{formatTime(h.time)}</span>
                      <WeatherIcon symbolCode={h.symbolCode} size={22} />
                      <span className="hourly-temp">{formatNumber(h.temperature, 0)}°</span>
                      <span className="hourly-precip">{(h.precipitation ?? 0) > 0 ? `${formatNumber(h.precipitation, 1)} mm` : '–'}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section aria-labelledby="daily-heading" className="weather-section">
              <h2 id="daily-heading" className="section-title">Veckoprognos</h2>
              <ul className="daily-list">
                {data.daily.map((d) => (
                  <li key={d.date} className="daily-item card">
                    <div className="daily-day"><strong>{weekdayName(d.date)}</strong><span>{formatDate(d.date + 'T12:00:00', { day: 'numeric', month: 'short' })}</span></div>
                    <WeatherIcon symbolCode={d.symbolCode} size={24} />
                    <span className="daily-cond">{d.condition}</span>
                    <span className="daily-temps">{formatNumber(d.minTemp, 0)}° / {formatNumber(d.maxTemp, 0)}°</span>
                    {(d.precipitationSum ?? 0) > 0 && <span className="daily-precip">{formatNumber(d.precipitationSum, 1)} mm</span>}
                  </li>
                ))}
              </ul>
            </section>

            <p className="source-note" style={{ marginTop: 'var(--space-6)' }}>
              Värdata från <a href={data.now.sourceUrl} target="_blank" rel="noopener noreferrer">SMHI</a> (Sveriges meteorologiska och hydrologiska institut). Prognosutfärdad {data.now.referenceTime ? formatDate(data.now.referenceTime) + ' ' + formatTime(data.now.referenceTime) : '–'}. Senast hämtad {formatTime(data.now.updatedAt)}. Mätdata från station {data.now.stationName}.
              {' '}<a href="https://opendata.smhi.se/apidoc/" target="_blank" rel="noopener noreferrer">SMHI Open Data-API</a>.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

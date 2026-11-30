import { Link } from 'react-router-dom';
import { Droplets, Wind, ArrowRight, RefreshCw } from 'lucide-react';
import { WeatherIcon } from './WeatherIcon';
import { LoadingState, ErrorState } from './ui/states';
import { formatNumber, formatTime, windDirectionLabel } from '@/lib/format';
import type { WeatherBundle } from '@/types';

export interface WeatherWidgetProps {
  bundle?: WeatherBundle | null;
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
}

export default function WeatherWidget({ bundle, loading, error, onRetry }: WeatherWidgetProps) {
  if (loading) return <LoadingState message="Hämtar väder från SMHI…" rows={1} />;
  if (error) return <ErrorState title="Väderdata kunde inte hämtas" message={error} onRetry={onRetry} />;
  if (!bundle) return <ErrorState title="Ingen väderdata" message="SMHI returnerade ingen data just nu." onRetry={onRetry} />;

  const { now } = bundle;
  const temp = now.temperature ?? now.observedTemperature;

  return (
    <article className="card weather-widget" aria-label="Väder i Gävle">
      <div className="weather-main">
        <div className="weather-temp">
          <span className="temp-value">{temp != null ? formatNumber(temp, 1) : '–'}°</span>
          <span className="temp-unit">Celsius</span>
        </div>
        <div className="weather-condition">
          <WeatherIcon symbolCode={now.symbolCode} size={44} />
          <p className="condition-label">{now.condition}</p>
          {now.observedTemperature != null && (
            <p className="observed-note">Mätt: {formatNumber(now.observedTemperature, 1)}° ({now.stationName})</p>
          )}
        </div>
      </div>

      <ul className="weather-stats">
        <li><Wind size={18} aria-hidden="true" /> <span>Vind {formatNumber(now.windSpeed, 1)} m/s{now.windDirection != null ? ` ${windDirectionLabel(now.windDirection)}` : ''}</span></li>
        <li><Droplets size={18} aria-hidden="true" /> <span>Nederbörd {now.precipitation != null ? formatNumber(now.precipitation, 1) + ' mm' : '–'}{now.precipitationProbability != null ? ` · ${formatNumber(now.precipitationProbability)}%` : ''}</span></li>
        <li><span className="stat-emoji" aria-hidden="true">💧</span> <span>Fuktighet {now.humidity != null ? formatNumber(now.humidity) + '%' : '–'}</span></li>
      </ul>

      <div className="weather-footer">
        <span className="updated-note"><RefreshCw size={13} aria-hidden="true" /> Uppdaterad {formatTime(now.time)}{now.referenceTime ? ` · prognos ${formatTime(now.referenceTime)}` : ''}</span>
        <Link to="/weather" className="widget-link">Fullständig prognos <ArrowRight size={15} aria-hidden="true" /></Link>
      </div>
      <p className="source-note">Källa: <a href={now.sourceUrl} target="_blank" rel="noopener noreferrer">{now.source}</a></p>
    </article>
  );
}

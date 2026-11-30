// SMHI Open Data integration (official Swedish Meteorological and Hydrological Institute).
// Docs: https://opendata.smhi.se/apidoc/  No API key required. CORS enabled.
import type { ForecastDay, ForecastHour, WeatherBundle, WeatherNow } from '@/types';

/** Gävle, Sweden. */
export const GAVLE = { lat: 60.6749, lon: 17.1413, name: 'Gävle' } as const;

/** Active SMHI observation station "Gävle A". */
export const SMHI_STATION = { id: 107420, name: 'Gävle A' } as const;

export const SMHI_FORECAST_URL =
  `https://opendata-download-metfcst.smhi.se/api/category/snow1g/version/1/geotype/point/lon/${GAVLE.lon}/lat/${GAVLE.lat}/data.json`;
export const SMHI_OBS_TEMP_URL =
  `https://opendata-download-metobs.smhi.se/api/version/1.0/parameter/1/station/${SMHI_STATION.id}/period/latest-hour/data.json`;
export const SMHI_SOURCE_URL = 'https://www.smhi.se/vader';
export const SMHI_OPEN_DATA_URL = 'https://opendata.smhi.se/apidoc/';

const SYMBOL_LABELS_SV: Record<number, string> = {
  1: 'Klart', 2: 'Mestadels klart', 3: 'Växlande molnighet', 4: 'Halvklart', 5: 'Molnigt', 6: 'Mulet',
  7: 'Dimma', 8: 'Lätta regnskurar', 9: 'Regnskurar', 10: 'Kraftiga regnskurar', 11: 'Åska',
  12: 'Lätt snöblandat regn i skurar', 13: 'Snöblandat regn i skurar', 14: 'Kraftigt snöblandat regn i skurar',
  15: 'Lätta snöbyar', 16: 'Snöbyar', 17: 'Kraftiga snöbyar', 18: 'Lätt regn', 19: 'Regn', 20: 'Kraftigt regn',
  21: 'Snöblandat regn', 22: 'Lätt snöfall', 23: 'Snöfall', 24: 'Kraftigt snöfall', 25: 'Åska med regn',
  26: 'Åska med snöblandat regn', 27: 'Åska med snöfall',
};

export function symbolToCondition(code: number | null): string {
  if (code == null) return 'Okänt väder';
  return SYMBOL_LABELS_SV[code] ?? 'Okänt väder';
}

/** Map Wsymb2 code to a coarse icon kind consumed by the UI. */
export type WeatherIconKind =
  | 'sun' | 'sun-cloud' | 'cloud' | 'clouds' | 'fog' | 'rain' | 'rain-heavy' | 'sleet' | 'snow' | 'thunder';

export function symbolToIconKind(code: number | null): WeatherIconKind {
  if (code == null) return 'cloud';
  if (code === 1) return 'sun';
  if (code === 2 || code === 3 || code === 4) return 'sun-cloud';
  if (code === 5) return 'cloud';
  if (code === 6) return 'clouds';
  if (code === 7) return 'fog';
  if (code >= 8 && code <= 10) return 'rain';
  if (code === 11 || code >= 25) return 'thunder';
  if (code >= 12 && code <= 14) return 'sleet';
  if (code >= 15 && code <= 17) return 'snow';
  if (code >= 18 && code <= 20) return 'rain-heavy';
  if (code === 21) return 'sleet';
  if (code >= 22 && code <= 24) return 'snow';
  return 'cloud';
}

// ---- SMHI raw shapes (partial) ----
interface SmhiTimeSeriesEntry { time: string; intervalParametersStartTime?: string; data: Record<string, number>; }
interface SmhiForecast { referenceTime: string; updated?: string; timeSeries: SmhiTimeSeriesEntry[]; }
interface SmhiObsValue { date: number; value: string; quality?: string; }
interface SmhiObs { updated?: number; value: SmhiObsValue[]; station?: { name?: string }; }

function num(v: unknown): number | null {
  if (typeof v === 'number' && Number.isFinite(v)) return v;
  if (typeof v === 'string' && v.trim() !== '' && Number.isFinite(Number(v))) return Number(v);
  return null;
}

export async function fetchWeatherBundle(signal?: AbortSignal): Promise<WeatherBundle> {
  const [fcstRes, obsRes] = await Promise.allSettled([
    fetch(SMHI_FORECAST_URL, { signal, headers: { Accept: 'application/json' } }),
    fetch(SMHI_OBS_TEMP_URL, { signal, headers: { Accept: 'application/json' } }),
  ]);

  let fcst: SmhiForecast | null = null;
  if (fcstRes.status === 'fulfilled' && fcstRes.value.ok) {
    fcst = (await fcstRes.value.json()) as SmhiForecast;
  }
  if (!fcst || !Array.isArray(fcst.timeSeries) || fcst.timeSeries.length === 0) {
    throw new Error('SMHI-sprognosen kunde inte hämtas');
  }

  let observedTemperature: number | null = null;
  let obsStationName: string = SMHI_STATION.name;
  if (obsRes.status === 'fulfilled' && obsRes.value.ok) {
    try {
      const obs = (await obsRes.value.json()) as SmhiObs;
      const latest = obs.value?.[obs.value.length - 1];
      observedTemperature = latest ? num(latest.value) : null;
      obsStationName = obs.station?.name ?? SMHI_STATION.name;
    } catch {
      observedTemperature = null;
    }
  }

  const series = [...fcst.timeSeries].sort((a, b) => a.time.localeCompare(b.time));
  const nowMs = Date.now();
  // nearest hour entry at or before now, else first entry
  let current = series[0];
  for (const e of series) {
    if (new Date(e.time).getTime() <= nowMs) current = e;
    else break;
  }

  const now: WeatherNow = {
    temperature: num(current.data.air_temperature),
    observedTemperature,
    condition: symbolToCondition(num(current.data.symbol_code)),
    symbolCode: num(current.data.symbol_code),
    windSpeed: num(current.data.wind_speed),
    windGust: num(current.data.wind_speed_of_gust),
    windDirection: num(current.data.wind_from_direction),
    precipitation: num(current.data.precipitation_amount_mean) ?? num(current.data.precipitation_amount_mean_deterministic),
    precipitationProbability: num(current.data.probability_of_precipitation),
    humidity: num(current.data.relative_humidity),
    pressure: num(current.data.air_pressure_at_mean_sea_level),
    time: current.time,
    referenceTime: fcst.referenceTime ?? null,
    updatedAt: new Date().toISOString(),
    stationName: obsStationName,
    source: 'SMHI Open Data',
    sourceUrl: SMHI_SOURCE_URL,
  };

  const hourly: ForecastHour[] = series
    .filter((e) => new Date(e.time).getTime() >= nowMs - 3600_000)
    .slice(0, 48)
    .map((e) => ({
      time: e.time,
      temperature: num(e.data.air_temperature),
      symbolCode: num(e.data.symbol_code),
      condition: symbolToCondition(num(e.data.symbol_code)),
      precipitation: num(e.data.precipitation_amount_mean) ?? num(e.data.precipitation_amount_mean_deterministic),
      precipitationProbability: num(e.data.probability_of_precipitation),
      windSpeed: num(e.data.wind_speed),
      windDirection: num(e.data.wind_from_direction),
    }));

  // daily aggregation
  const byDay = new Map<string, { temps: number[]; precip: number; codes: number[] }>();
  for (const e of series) {
    const day = e.time.slice(0, 10);
    const bucket = byDay.get(day) ?? { temps: [], precip: 0, codes: [] };
    const t = num(e.data.air_temperature);
    if (t != null) bucket.temps.push(t);
    const p = num(e.data.precipitation_amount_mean) ?? num(e.data.precipitation_amount_mean_deterministic);
    if (p != null) bucket.precip += p;
    const c = num(e.data.symbol_code);
    if (c != null) bucket.codes.push(c);
    byDay.set(day, bucket);
  }
  const daily: ForecastDay[] = [...byDay.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(0, 8)
    .map(([date, b]) => {
      // prefer a daytime symbol (code at ~12:00) - approximate by most common
      const code = mostCommon(b.codes);
      return {
        date,
        minTemp: b.temps.length ? Math.min(...b.temps) : null,
        maxTemp: b.temps.length ? Math.max(...b.temps) : null,
        symbolCode: code,
        condition: symbolToCondition(code),
        precipitationSum: Math.round(b.precip * 10) / 10,
      };
    });

  return { now, hourly, daily };
}

function mostCommon(codes: number[]): number | null {
  if (!codes.length) return null;
  const counts = new Map<number, number>();
  for (const c of codes) counts.set(c, (counts.get(c) ?? 0) + 1);
  let best = codes[0];
  let bestN = 0;
  for (const [code, n] of counts) if (n > bestN) { best = code; bestN = n; }
  return best;
}

import {
  Sun, CloudSun, Cloud, Cloudy, CloudFog, CloudRain, CloudDrizzle, CloudSnow, CloudLightning, CloudHail, Snowflake, type LucideProps,
} from 'lucide-react';
import { symbolToIconKind } from '@/lib/smhi';

export function WeatherIcon({ symbolCode, size = 24, ...props }: { symbolCode: number | null } & LucideProps) {
  const kind = symbolToIconKind(symbolCode);
  const common = { size, 'aria-hidden': true as const, ...props };
  switch (kind) {
    case 'sun': return <Sun {...common} />;
    case 'sun-cloud': return <CloudSun {...common} />;
    case 'cloud': return <Cloud {...common} />;
    case 'clouds': return <Cloudy {...common} />;
    case 'fog': return <CloudFog {...common} />;
    case 'rain': return <CloudDrizzle {...common} />;
    case 'rain-heavy': return <CloudRain {...common} />;
    case 'sleet': return <CloudHail {...common} />;
    case 'snow': return <CloudSnow {...common} />;
    case 'thunder': return <CloudLightning {...common} />;
    default: return <Snowflake {...common} />;
  }
}

# Gävle Live – Persistent Project Memory

## Overview
En professionell, modern lokal informationsplattform för **Gävle och regionen**. Presenterar väder, event, trafik och lokala nyheter från offentliga, kostnadsfria källor. Håller fast vid principen: **aldrig påhittad information som live-data**.

**Public URL**: https://kallekalsong.github.io/gavle-live/

## Tech Stack
- **Framework**: React 19 + TypeScript (strict mode)
- **Build Tool**: Vite 8 with ESM modules
- **Styling**: CSS modules, Framer Motion animations
- **State Management**: TanStack Query (React Query) for data fetching + caching
- **Routing**: React Router DOM v7
- **Deployment**: GitHub Pages via GitHub Actions CI/CD

## Architecture

### Frontend (`src/`)
- `src/main.tsx`: Root React app with ThemeProvider, QueryClientProvider
- `src/App.tsx`: Main router (Home, Weather, Events, Traffic, News, About)
- `src/lib/`: Utility modules:
  - `sm.ts` – SMHI Open Data weather API wrapper
  - `events.ts` – Gävle kommun event feed parser
  - `news.ts` – RSS aggregator for local news sources
  - `traffic.ts` – Trafikverket traffic incidents
  - `safeFetch.ts` – Axios wrapper with error handling
- `src/theme/`: ThemeContext for light/dark mode

### Data Pipeline
1. **Prebuild**: `node scripts/fetch-data.mjs` fetches data server-side
2. **Storage**: Built into `dist/data/*.json` (weather, events, news, traffic)
3. **Deployment**: GitHub Actions CI publishes to GitHub Pages on push to main
4. **Caching**: TanStack Query 5-min staleTime + browser storage

### Deployment (GitHub Actions)
- Workflow: Deploy on push to `main` + scheduled runs
- Steps: Fetch data → Build (`vite build`) → Upload artifact → Deploy to Pages
- Base path: `/gavle-live/` set in `vite.config.ts` and env `VITE_BASE`
- SPA fallback: `public/404.html` handles client-side routing

## Data Sources

### 🌤️ Väder (Weather)
- **Source**: SMHI Open Data API (no API key, CORS enabled)
- **Location**: Gävle (60.6749, 17.1413)
- **Endpoints**: 
  - `snow1g v1` for forecast (5 days + hourly data)
  - `metobs v1.0` for current station data (Gävle A 107420)
- **Features**: Temperature, wind speed, precipitation, weather condition, cached responses

### 📅 Event
- **Source**: Gävle kommun event feed (`gavle.se/evenemang/feed/`)
- **Types**: Verified official events vs manually curated items
- **Storage**: `public/data/events.json` + curated list in `scripts/curated-events.json`

### 🚗 Trafik (Traffic)
- **Source**: Trafikverket open API (`api.trafikinfo.trafikverket.se/v2/data`)
- **Requires**: Free API key (stored in CI environment or config)
- **Policy**: Never fabricate traffic incidents; show error if unavailable

### 📰 Nyheter (News)
- **RSS Sources** (fetched server-side in CI):
  - Gefle Dagblad: `gd.se/rss.xml`
  - Gävle kommun: `gavle.se/rss`
  - P4 Gävleborg: `api.sr.se/api/rss/channel/210`
- **Storage**: Aggregated into `public/data/news.json`

## Features
1. **Weather Dashboard**: Current conditions + 5-day forecast with caching
2. **Events Calendar**: Upcoming events from official municipal calendar
3. **Traffic Incidents**: Real-time traffic alerts from Trafikverket
4. **News Feed**: Local news aggregation from multiple RSS sources
5. **Dark/Light Theme**: Toggle between themes via ThemeContext
6. **Responsive Design**: Works on mobile, tablet, desktop
7. **404 Handler**: Custom 404 page for SPA routing fallback
8. **SEO Friendly**: Static HTML output from Vite build

## Data Format Examples

### Weather Data (`dist/data/weather.json`)
```json
{
  "station": "Gävle A 107420",
  "observations": [...],
  "forecasts": [...],
  "fetchedAt": "ISO timestamp",
  "sourceUrl": "https://www.smhi.se/data/weather..."
}
```

### Events Data (`dist/data/events.json`)
```json
{
  "events": [
    {
      "title": "...",
      "startTimestamp": "...",
      "location": "...",
      "source": "Verified" | "Curated",
      "sourceUrl": "..."
    }
  ]
}
```

## Build Commands
```bash
# Fetch data and build production site
npm run build

# Development server with data pre-fetched
npm run dev

# Type checking
npm run typecheck

# Linting
npm run lint

# Preview build locally
npm run preview
```

## Scripts Directory
- `scripts/fetch-data.mjs`: Main data fetching script for weather, events, news, traffic
- `scripts/curated-events.json`: Manually curated event list (override for special events)
- `scripts/emit-routes.mjs`: Emits route info after build

## Maintenance Commands
```bash
# Update all data sources and rebuild
npm run data && npm run build

# Check CI prerequisites
npm run typecheck && npm run lint

# Manually trigger GitHub Actions via UI
# Repo → Actions → "Deploy" → Run workflow
```

## Environment Variables
- `VITE_BASE`: Override base path (default: `/gavle-live/`)
- Traffic API key: Set in CI environment variables (not committed)

## Security & Privacy
- **No secrets stored**: API keys and config values only in CI env vars
- **Transparent data**: All sources openly listed; verified URLs to source feeds
- **Privacy-friendly**: No personal data collection; only public/open APIs
- **Error handling**: Never fabricates missing data; shows "data unavailable" messages

## Known Limitations
- Traffic API requires external key (not in repo); shows error if not available
- RSS feeds must be publicly accessible
- Weather cache: 5-minute stale time before refetch
- SMHI station coverage limited to what's publicly available

## GitHub Repository
Track changes via: `git remote -v` and `.git/config` for remotes, branches, and last commits.

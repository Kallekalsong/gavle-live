# Gävle Live – Projektsammanfattning

## Status
Fungerande, statisk produktionssite (React 19 + TypeScript strict + Vite 8) för Gävle & regionen. **Ingen påhittad data som live-data.** Bygger `tsc -b` + `oxlint` rent, `npm run build` grön, inga konsolfel, responsiv, ljust/mörkt läge, GitHub Pages via Actions.

## Datakällor (kostnadsfria, verifierade live)
- **Väder – SMHI Open Data** (ingen nyckel, CORS `*`): prognos `snow1g v1` punkt `lon 17.1413 lat 60.6749`; observation station **Gävle A 107420** `metobs v1.0 parameter/1 .../latest-hour`. Visar temp, vind, nederbörd, väder, senast uppdaterad; cache (React Query) + felhantering; timvis + 7-dagars prognos.
- **Nyheter – RSS** server-sidig (CI) → `public/data/news.json`: Gefle Dagblad `gd.se/rss.xml`, Gävle kommun `gavle.se/rss`, P4 Gävleborg `api.sr.se/api/rss/channel/210`. Källa + datum + länk; källfilter; fel → status, inget påhittat.
- **Event – Gävle kommun** `gavle.se/evenemang/feed/` → `public/data/events.json`. Verifierat källa vs manuellt kurerat (`scripts/curated-events.json`); datum/plats/källa. Fel → meddelande.
- **Trafik – Trafikverket** `api.trafikinfo.trafikverket.se/v2/data.json` `Situation` server-sidig (CI) → `public/data/traffic.json`. **Kostnadsfri API-nyckel krävs**; sätt GitHub Secret `TRAFIKVERKET_API_KEY`. Utan nyckel: instruktion + inga incidenter (aldrig påhittade). Officiella realtidslänkar.

## Arkitektur
`scripts/fetch-data.mjs` (`prebuild`/`predev`/`npm run data`) hämtar riktig data server-sidan, undviker CORS, cachelagrar i statisk JSON, skyddar API-nyckel. Klientväder direkt mot SMHI. React Query-cache + retry + auto-refresh. Fel → `LoadingState`/`ErrorState`/`EmptyState`. 

## Routing (basename `/gavle-live/`)
`/` Hem, `/weather`, `/events`, `/traffic`, `/news`, `/about`, `/privacy`, `/search`, 404. `BrowserRouter basename`, `ScrollToTop`, lazy-laddning. SPA-fallback `public/404.html`.

## Design
Skandinaviskt premium: blå/vit + subtil lila. `styles/variables.css` tokens + `[data-theme='dark']`. Ljust/mörkt (manuellt + system, `localStorage`, ingen FOUC). Responsiv mobil-first, rounded cards, konsekvent spacing, subtila animationer + `prefers-reduced-motion`, synlig fokus, `lucide-react`, Inter→system fallback. **Removed:** hårdkodade `matchMedia` i render, trasiga tema-klasser, `#`-länkar, påhittade statistik/events/trafik/nyheter, falsk e-post, "sample data", trasiga App/hooks/typ-dump, felaktig SMHI-URL, trasig remote, strict av, osäker stuff.

## Theme system
`ThemeProvider` + `useTheme`, `data-theme`, `color-scheme`, persistering. 

## Deployment
`.github/workflows/deploy.yml` (`tsc -b`, `lint`, `npm run build`, `upload-pages-artifact`, `deploy-pages`, schedule + push main + manual). `base: /gavle-live/`, `.nojekyll`. Guide `deploy.md`.

## Kända manuella steg
1. Skapa publikt GitHub-repo `gavle-live` (om ej finns); knuffa `main`.
2. Settings → Pages → Source: **GitHub Actions**.
3. (Valfritt) Trafikverket kostnadsfri nyckel → GitHub Secret `TRAFIKVERKET_API_KEY` + repo-datakälla länkad på `/traffic`.
4. Ange ditt riktiga GitHub-användarnamn (repots ägare bestämmer Pages-URL `https://<user>.github.io/gavle-live/`).

## Kvalitet
`npm run build` ✅, `tsc -b` ✅, `oxlint` ✅, datapipeline ✅ (riktiga flöden), routing/tema/sök/meny ✅ testat i webbläsare, inga konsolfel. Strict TS. Ingen hemlighet exponerad. 

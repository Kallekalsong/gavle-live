# Gävle Live 🌤️

En professionell, modern lokal informationsplattform för **Gävle och regionen**. Håll dig uppdaterad på väder, event, trafik och lokala nyheter — allt från offentliga, kostnadsfria källor.

> **Ärlighetsprincip:** Gävle Live presenterar *aldrig* påhittad information som live-data. När en källa är otillgänglig visas ett tydligt meddelande. Manuellt kurerat innehåll märks ut som sådant.

## 🌐 Live

Publicerad med GitHub Pages:

```
https://kallekalsong.github.io/gavle-live/
```

(Om du kör i ett annat repo, sätt `VITE_BASE`.)

## ✨ Funktioner

- 🌤️ **Väder från SMHI Open Data** – aktuella observationer + prognos för Gävle, temperatur, vind, nederbörd, väder, senast uppdaterad, cachelagring och felhantering. *(ingen API-nyckel)*
- 📅 **Event** – kommande evenemang från Gävle kommuns officiella kalender; verifierat källa särskiljs från manuellt kurerat; datum, plats, källa.
- 🚗 **Trafik** – verkliga trafikhändelser från Trafikverket öppna data. Kräver en **kostnadsfri API-nyckel** (se nedan). Inga påhittade incidenter.
- 📰 **Nyheter** – samlade lokala RSS-flöden: **Gefle Dagblad**, **Gävle kommun**, **P4 Gävleborg** (Sveriges Radio); källa + publiceringsdatum; källfilter; otillgängliga flöden hanteras.
- 🔍 **Sök** – sök bland sidor, nyheter och event.
- 🌐 **Ljust/mörkt läge** – manuellt växlande + följer systeminställning; sparas lokalt; ingen spårning.
- 📱 **Responsiv, mobil-first** design; snygg typografi; subtila animationer; synlig fokus; `prefers-reduced-motion`.
- ♿ Tillgänglighet: semantisk HTML, ARIA, tangentbordsnavigation, skip-link.

## 🧱 Tech stack

- **React 19** + **TypeScript** (strict)
- **Vite 8** (build) + **@vitejs/plugin-react**
- **react-router-dom 7** (client routing; `basename` = Vite `base`)
- **@tanstack/react-query** (cachelagring, `staleTime`, retry, auto-refresh)
- **lucide-react** ikoner, **framer-motion** (subtila animationer tillgängliga)
- **fast-xml-parser** (server-sidig RSS-parsning i CI)
- Ren CSS med design tokens (inga externa UI-ramverk)

## 🚀 Kom igång

```bash
npm install
npm run dev        # startar dev-servern (kör också `predev` som hämtar riktig data)
```

Öppna `http://localhost:5173/gavle-live/` (base `/gavle-live/`).

### Skript

| Kommando | Vad |
|---|---|
| `npm run dev` | Dev-server (+ `predev` datainsamling) |
| `npm run build` | `tsc -b` + `vite build` (+ `prebuild` datainsamling) → `dist/` |
| `npm run typecheck` | `tsc -b` TypeScript-kontroll |
| `npm run lint` | `oxlint` |
| `npm run data` | Hämta riktiga nyheter/event/trafik → `public/data/*.json` |
| `npm run preview` | Förhandsgranska produktionsbygget |

## 🔌 Datakällor (kostnadsfria, inga hemligheter i frontend)

### Väder – SMHI Open Data
Officiell SMHI. Ingen nyckel.
- Prognos (punkt): `https://opendata-download-metfcst.smhi.se/api/category/snow1g/version/1/geotype/point/lon/17.1413/lat/60.6749/data.json`
- Observation (station Gävle A, 107420): `https://opendata-download-metobs.smhi.se/api/version/1.0/parameter/1/station/107420/period/latest-hour/data.json`
- CORS öppet (`Access-Control-Allow-Origin: *`). Cachelagring + felhantering i appen.
- Docs: https://opendata.smhi.se/apidoc/

### Nyheter – RSS (server-sidig aggregering)
Hämtas server-sidan (GitHub Actions) → statisk JSON (inga CORS-problem).
- Gefle Dagblad: `https://www.gd.se/rss.xml`
- Gävle kommun: `https://www.gavle.se/rss`
- P4 Gävleborg: `https://api.sr.se/api/rss/channel/210`

### Event – Gävle kommun
- `https://www.gavle.se/evenemang/feed/` (kommunens officiella kalender-RSS)
- Komplettera gärna `scripts/curated-events.json` (märks som *manuellt kurerat*, aldrig som verifierad källa).

### Trafik – Trafikverket öppna data
- API: `https://api.trafikinfo.trafikverket.se/v2/data.json`, objekt `Situation`.
- **Kostnadsfri API-nyckel krävs.** Så här får du en:
  1. Skapa konto på **https://data.trafikverket.se/** (Trafikverkets datautbytesportal).
  2. Begär en API-nyckel (`authenticationkey`) – kostnadsfri.
  3. **GitHub Pages:** lägg nyckeln som **GitHub Secret** `TRAFIKVERKET_API_KEY` (Settings → Secrets and variables → Actions). Den används server-sidan i CI, exponeras **inte** i webbläsaren.
  4. **Lokalt:** `TRAFIKVERKET_API_KEY=... npm run data`.
- Utan nyckel visas en tydlig instruktion och **inga** trafikhändelser (aldrig påhittade). Officiell realtid: https://www.trafikverket.se/trafikinformation/

## 🛰️ Arkitektur: riktig data, cachelagring

Två lager:
1. **Klient (väder):** SMHI direkt i webbläsaren (CORS), React Query `staleTime` + `refetchInterval` + retry.
2. **Server (nyheter/event/trafik):** `scripts/fetch-data.mjs` körs i CI (`prebuild`) + schemalagt, hämtar riktiga data, skriver `public/data/*.json`. Statisk hosting, inga nycklar i frontend, inga CORS-problem. Fel → tomma listor + status, aldrig påhittat.

## 🌐 GitHub Pages

Fullständig guide: **[deploy.md](deploy.md)**. Kort:
- `base: '/gavle-live/'` i `vite.config.ts` (matchar repots namn; `VITE_BASE` kan överrida).
- `.github/workflows/deploy.yml` bygger (`tsc -b`, `lint`, `npm run build`), hämtar data, publicerar `dist/`, **auto-deploy vid push till `main`** + schemalagd uppdatering.
- SPA-fallback `public/404.html` + `.nojekyll`.
- Aktivera i GitHub: *Settings → Pages → Source: GitHub Actions*.

## 🔒 Säkerhet

Inga hemligheter i kod/frontend. Trafikverket-nyckel som GitHub Secret, används endast server-sidan. Inga kakor för spårning; tema sparas lokalt. Se sidan *Integritetspolicy*.

## 📁 Struktur

```
src/
  components/      # Header, Footer, Hero, Dashboard, widgets, ui/states
  pages/           # Hem(wired), Weather, Events, Traffic, News, About, Privacy, Search, NotFound
  theme/           # ThemeProvider (ljust/mörkt, persisterad)
  lib/             # smhi, news, events, traffic, safeFetch, format, queries, sources
  styles/          # variables.css (tokens + dark), global.css, per-område
  types.ts
scripts/fetch-data.mjs   # server-sidig datainsamling (CI)
public/data/             # genererad realtids-JSON (nyheter/event/trafik)
public/404.html          # GitHub Pages SPA-fallback
.github/workflows/deploy.yml
```

## 📄 Dokumentation

- **[deploy.md](deploy.md)** – GitHub Pages-deployment
- **[SUMMARY.md](SUMMARY.md)** – projektsammanfattning

## Licens

MIT. Innehåll från externa källor tillhör respektive källa.

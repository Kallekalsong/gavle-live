# Gävle Live – Deployment Guide (GitHub Pages)

Gävle Live är en **statisk Vite + React + TypeScript**-site. Produktion byggs till `dist/` och publiceras på **GitHub Pages** med **GitHub Actions**.

## Förutsättningar
- Node.js **18+** (CI använder 22), npm, Git, GitHub-konto.
- GitHub CLI `gh` (valfritt men rekommenderat).

## Viktiga inställningar (klart i repo)
1. **Base path** = `/gavle-live/` i `vite.config.ts` (matchar repo-namnet `gavle-live`). Override med env `VITE_BASE`. GitHub Pages publicerar projektsites på `https://<användare>.github.io/gavle-live/`.
2. **Router basename** = `import.meta.env.BASE_URL`.
3. **SPA-fallback**: `public/404.html` + restore-script → direktlänkar/refresh fungerar. `.nojekyll` + `/gavle-live/`-baserade assets.
4. **Automatisk deploy**: `.github/workflows/deploy.yml`, `on: push: main` + `workflow_dispatch` + `schedule`, `actions/upload-pages-artifact@v3` + `actions/deploy-pages@v4`, `pages: write`, `id-token: write`.
5. **Data**: `prebuild` kör `scripts/fetch-data.mjs` → hämtar riktig data → `dist/data/*.json`. Schemalagd omkörning uppdaterar realtidsdata.

## Steg-för-steg

### 1. Skapa GitHub-repot (kostnadsfritt, publikt)
Med `gh` (ditt GitHub-konto; verifiera `gh auth status`, använd ditt *riktiga* användarnamn — inte "Lucas" om det inte är ditt):
```bash
gh repo create <DITT-ANVÄNDARNAMN>/gavle-live --public --source=. --remote=origin --push
```
Eller manuellt: github.com/new → namn `gavle-live` → **Public** → ingen README → skapa. Sedan:
```bash
git remote add origin https://github.com/<DITT-ANVÄNDARNAMN>/gavle-live.git   # (eller fixa: git remote set-url origin ...)
git branch -M main
git push -u origin main
```
**Skapa inte över ett befintligt repo.** Kontrollera `gh repo view <namn>` först.

### 2. Aktivera GitHub Pages
Repo → **Settings → Pages → Build and deployment → Source: GitHub Actions**.
(Att välja root/`/` räcker INTE; workflowen laddar upp `dist/`.) Du behöver **inte** välja mapp manuellt.

### 3. (Valfritt) Trafikverket API-nyckel
Trafikdata kräver en **kostnadsfri** nyckel:
1. Konto på https://data.trafikverket.se/
2. Begär API-nyckel (`authenticationkey`).
3. Repo → **Settings → Secrets and variables → Actions → New repository secret**: namn `TRAFIKVERKET_API_KEY`.
4. Knuffa om en commit / kör workflow. Nyckeln används **server-sidan**, exponeras aldrig i webbläsaren.

### 4. Bygg & verifiera lokalt
```bash
npm ci
npm run typecheck     # tsc -b
npm run lint          # oxlint
npm run build         # tsc -b && vite build (+ data)
npm run preview       # http://localhost:4173/gavle-live/
```
Kontrollera att `dist/index.html`, `dist/assets/*`, `dist/data/*.json`, `dist/404.html`, `dist/.nojekyll` finns och att asset-URL:er börjar med `/gavle-live/`.

### 5. Publicerad URL
```
https://<DITT-ANVÄNDARNAMN>.github.io/gavle-live/
```
Varje push till `main` (+ schema/`workflow_dispatch`) bygger & deployar automatiskt. Följ i repo → **Actions**. Kontrollera inga konsolfel + routing `/gavle-live/weather`, `/gavle-live/news`, etc. + refresh på djuplänk.

## Felsökning
- **404 på assets**: base matchar inte repots namn. Säkerställ `base: '/gavle-live/'`.
- **Djuplänk 404**: `public/404.html` + restore + Source=GitHub Actions.
- **Tomma nyheter/event**: källa otillgänglig → appen visar status; kör `npm run data`. Kontrollera workflow-loggar. Inget påhittat visas.
- **Trafik saknas**: saknar `TRAFIKVERKET_API_KEY`-secret (se ovan).
- **Byggfel TS**: `npm run typecheck`; vi gömmer inte fel (strict).

## Säkerhet
Inga tokens/hemligheter i kod. Endast GitHub Secrets + `secrets.GITHUB_TOKEN` i workflow. Rotera nycklar vid läckage. `gh auth` använder keyring; logga aldrig ut token.

**Ingen betald tjänst krävs.**

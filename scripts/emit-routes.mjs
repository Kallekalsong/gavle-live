// Post-build: emit a copy of index.html for each known SPA route so GitHub Pages
// returns HTTP 200 (not relying on the 404.html fallback) for deep links / refresh.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(__dirname, '../dist');

const ROUTES = ['weather', 'events', 'traffic', 'news', 'about', 'privacy', 'search'];

async function main() {
  const html = await readFile(path.join(DIST, 'index.html'), 'utf-8');
  for (const route of ROUTES) {
    const dir = path.join(DIST, route);
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, 'index.html'), html);
  }
  console.log(`[emit-routes] wrote ${ROUTES.length} route index.html files`);
}

main().catch((err) => { console.error(err); process.exit(1); });

// After `vite build`: puts each page's server-rendered HTML inside its <div id="root">,
// so visitors (and search engines) see the page before any JavaScript has run.
// The page scripts then hydrate this HTML instead of drawing it from scratch.
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const { pages } = await import(pathToFileURL(resolve(root, 'dist-ssr/entry-server.js')).href);

for (const [file, render] of Object.entries(pages)) {
  const path = resolve(root, 'dist', file);
  const html = readFileSync(path, 'utf8');
  const marker = /(<div id="root"[^>]*>)(<\/div>)/;
  if (!marker.test(html)) throw new Error(`No empty <div id="root"> in ${file}`);
  const out = html.replace(marker, (_, open, close) => open + render() + close);
  writeFileSync(path, out);
  console.log(`prerendered ${file} (${Math.round(out.length / 1024)} kB)`);
}
rmSync(resolve(root, 'dist-ssr'), { recursive: true, force: true });

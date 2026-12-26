// After `vite build`: puts each page's server-rendered HTML inside its <div id="root">,
// so visitors (and search engines) see the page before any JavaScript has run.
// The page scripts then hydrate this HTML instead of drawing it from scratch.
//
// Gives every local <img> its real width and height (when the markup has none), so the browser keeps
// the right space for it before it loads. Same numbers as the file itself, so nothing looks different.
//
// Then inlines each page's critical CSS (Beasties): the rules the rendered HTML uses go into a
// <style> in the <head>, and the full stylesheet loads without blocking the first paint.
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import Beasties from 'beasties';
import { imageSize } from 'image-size';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
const { pages } = await import(pathToFileURL(resolve(root, 'dist-ssr/entry-server.js')).href);

const beasties = new Beasties({
  path: dist,
  publicPath: '/',
  preload: 'media', // <link media="print" onload="this.media='all'"> + <noscript> fallback
  pruneSource: false, // the full stylesheet still holds every rule (classes added later by scripts)
  inlineFonts: false,
  preloadFonts: false, // the body font is preloaded by the fonts plugin (vite.config.js)
  reduceInlineStyles: false, // keep the inline @font-face rules as they are
  logLevel: 'warn',
});

const sizeCache = new Map();
function withImageSizes(html) {
  return html.replace(/<img\b[^>]*>/g, (tag) => {
    if (/\swidth=/.test(tag) || /\sheight=/.test(tag)) return tag;
    const src = (tag.match(/\ssrc="([^"]+)"/) || [])[1];
    if (!src || !src.startsWith('/') || src.startsWith('//')) return tag;
    if (!sizeCache.has(src)) {
      let dim = null;
      try {
        const d = imageSize(readFileSync(resolve(dist, '.' + src.split('?')[0])));
        if (d.width && d.height) dim = d;
      } catch {}
      sizeCache.set(src, dim);
    }
    const d = sizeCache.get(src);
    return d ? tag.replace(/^<img\b/, `<img width="${d.width}" height="${d.height}"`) : tag;
  });
}

for (const [file, render] of Object.entries(pages)) {
  const path = resolve(dist, file);
  const html = readFileSync(path, 'utf8');
  const marker = /(<div id="root"[^>]*>)(<\/div>)/;
  if (!marker.test(html)) throw new Error(`No empty <div id="root"> in ${file}`);
  const rendered = withImageSizes(html.replace(marker, (_, open, close) => open + render() + close));
  const out = await beasties.process(rendered);
  writeFileSync(path, out);
  console.log(`prerendered ${file} (${Math.round(out.length / 1024)} kB)`);
}
rmSync(resolve(root, 'dist-ssr'), { recursive: true, force: true });

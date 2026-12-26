import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Off-screen sections skip rendering until they come near the screen (content-visibility in the page CSS),
// so their height is only estimated. Before an in-page jump (a #link to an element on this page, or a URL
// that arrives with a #) every section is drawn for real (html.cv-off), so the jump lands on the right spot.
const JUMP_FIX = `<script>(function(d){var off=function(){d.documentElement.classList.add('cv-off')};if(location.hash.length>1)off();d.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href*="#"]');if(a&&a.hash.length>1&&a.pathname===location.pathname&&d.getElementById(decodeURIComponent(a.hash.slice(1))))off()},true);addEventListener('hashchange',off)})(document)</script>`;

// Self-hosted fonts (public/fonts/, built by scripts/build-fonts.mjs). Each page marks the spot in its
// <head> with <!--fonts--> (every font) or <!--fonts:Inter Tight--> (only the families named).
// The @font-face rules go there inline, plus a preload for the body font, so text never waits for an
// extra stylesheet or another server.
function fonts() {
  const faces = readFileSync(resolve(import.meta.dirname, 'src/styles/fonts.css'), 'utf8')
    .split('\n')
    .filter((l) => l.startsWith('@font-face'));
  const body = faces.find((l) => l.includes("'Inter Tight'") && l.includes('-latin-')).match(/url\(([^)]+)\)/)[1];
  return {
    name: 'apex-fonts',
    transformIndexHtml(html) {
      return html.replace(/<!--fonts(?::([^>]*))?-->/, (_, only) => {
        const families = only ? only.split(',').map((f) => f.trim()) : null;
        const css = faces.filter((l) => !families || families.some((f) => l.includes(`'${f}'`))).join('');
        return `<link rel="preload" href="${body}" as="font" type="font/woff2" crossorigin><style>${css}</style>${JUMP_FIX}`;
      });
    },
  };
}

// One React site, three pages:
//   /                    index.html                     Apex home (src/)
//   /apex-performance/   apex-performance/index.html    Apex Performance (src/pages/apex-performance/)
//   /pages-that-sell/    pages-that-sell/index.html     Pages That Sell (src/pages/pages-that-sell/)
// Hook House lives at https://hookhouse.in.
export default defineConfig({
  plugins: [fonts(), react()],
  build: {
    // The small logo copies (brands/320/) are srcset candidates: keep them as files so a page
    // never carries both sizes inside its JavaScript. Everything else keeps Vite's default.
    assetsInlineLimit: (file) => (/[\\/]brands[\\/]320[\\/]/.test(file) ? false : undefined),
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, 'index.html'),
        apexPerformance: resolve(import.meta.dirname, 'apex-performance/index.html'),
        pagesThatSell: resolve(import.meta.dirname, 'pages-that-sell/index.html'),
        privacyPolicy: resolve(import.meta.dirname, 'privacy-policy/index.html'),
        refundPolicy: resolve(import.meta.dirname, 'refund-policy/index.html'),
        termsOfService: resolve(import.meta.dirname, 'terms-of-service/index.html'),
        notFound: resolve(import.meta.dirname, '404.html'), // Vercel serves dist/404.html for unknown URLs
      },
      output: {
        // React is shared by every page, so visitors download it once and the browser caches it.
        manualChunks: (id) => (id.includes('node_modules/react') ? 'react' : undefined),
      },
    },
  },
});

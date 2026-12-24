import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// One React site, three pages:
//   /                    index.html                     Apex home (src/)
//   /apex-performance/   apex-performance/index.html    Apex Performance (src/pages/apex-performance/)
//   /pages-that-sell/    pages-that-sell/index.html     Pages That Sell (src/pages/pages-that-sell/)
// Hook House lives at https://hookhouse.in.
export default defineConfig({
  plugins: [react()],
  build: {
    // The small logo copies (brands/320/) are srcset candidates: keep them as files so a page
    // never carries both sizes inside its JavaScript. Everything else keeps Vite's default.
    assetsInlineLimit: (file) => (/[\\/]brands[\\/]320[\\/]/.test(file) ? false : undefined),
    rollupOptions: {
      input: {
        home: resolve(__dirname, 'index.html'),
        apexPerformance: resolve(__dirname, 'apex-performance/index.html'),
        pagesThatSell: resolve(__dirname, 'pages-that-sell/index.html'),
        privacyPolicy: resolve(__dirname, 'privacy-policy/index.html'),
        refundPolicy: resolve(__dirname, 'refund-policy/index.html'),
        termsOfService: resolve(__dirname, 'terms-of-service/index.html'),
      },
      output: {
        // React is shared by every page, so visitors download it once and the browser caches it.
        manualChunks: (id) => (id.includes('node_modules/react') ? 'react' : undefined),
      },
    },
  },
});

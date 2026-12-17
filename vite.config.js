import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// One React site, four pages:
//   /                    index.html                     Apex home (src/)
//   /apex-performance/   apex-performance/index.html    Apex Performance (src/pages/apex-performance/)
//   /pages-that-sell/    pages-that-sell/index.html     Pages That Sell (src/pages/pages-that-sell/)
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        home: resolve(__dirname, 'index.html'),
        apexPerformance: resolve(__dirname, 'apex-performance/index.html'),
        pagesThatSell: resolve(__dirname, 'pages-that-sell/index.html'),
      },
    },
  },
});

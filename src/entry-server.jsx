// Build-time only: renders every page to HTML so the first paint doesn't wait for JavaScript.
// scripts/prerender.mjs writes this HTML into each built page; the browser then hydrates it.
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import HomeApp from './App.jsx';
import ApexPerformanceApp from './pages/apex-performance/App.jsx';
import PagesThatSellApp from './pages/pages-that-sell/App.jsx';
import PolicyPage from './pages/policies/PolicyPage.jsx';

// Each page is rendered with the same tree its main.jsx hydrates.
export const pages = {
  'index.html': () => renderToString(<StrictMode><HomeApp /></StrictMode>),
  'apex-performance/index.html': () => renderToString(<ApexPerformanceApp />),
  'pages-that-sell/index.html': () => renderToString(<StrictMode><PagesThatSellApp /></StrictMode>),
  'privacy-policy/index.html': () => renderToString(<StrictMode><PolicyPage slug="privacy-policy" /></StrictMode>),
  'refund-policy/index.html': () => renderToString(<StrictMode><PolicyPage slug="refund-policy" /></StrictMode>),
  'terms-of-service/index.html': () => renderToString(<StrictMode><PolicyPage slug="terms-of-service" /></StrictMode>),
};

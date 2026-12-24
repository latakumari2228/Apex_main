import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

// The built page already holds the rendered HTML (scripts/prerender.mjs): hydrate it.
// In `npm run dev` the root is empty, so draw it.
const el = document.getElementById('root');
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);
if (el.hasChildNodes()) hydrateRoot(el, app);
else createRoot(el).render(app);

import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import PolicyPage from './PolicyPage.jsx';
import './policies.css';

// The built page already holds the rendered HTML (scripts/prerender.mjs): hydrate it.
// In `npm run dev` the root is empty, so draw it.
const root = document.getElementById('root');
const app = (
  <StrictMode>
    <PolicyPage slug={root.dataset.policy} />
  </StrictMode>
);
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);

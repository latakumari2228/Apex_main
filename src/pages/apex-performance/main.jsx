import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import './home.css';

// The built page already holds the rendered HTML (scripts/prerender.mjs): hydrate it.
// In `npm run dev` the root is empty, so draw it.
const el = document.getElementById('root');
if (el.hasChildNodes()) hydrateRoot(el, <App />);
else createRoot(el).render(<App />);

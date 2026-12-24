import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

// The built page already holds the rendered HTML (scripts/prerender.mjs): hydrate it.
// In `npm run dev` the root is empty, so draw it.
const el = document.getElementById('root');
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
if (el.hasChildNodes()) ReactDOM.hydrateRoot(el, app);
else ReactDOM.createRoot(el).render(app);

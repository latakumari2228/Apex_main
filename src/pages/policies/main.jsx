import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import PolicyPage from './PolicyPage.jsx';
import './policies.css';

const root = document.getElementById('root');
createRoot(root).render(
  <StrictMode>
    <PolicyPage slug={root.dataset.policy} />
  </StrictMode>,
);

import './index.css';
import afterPaint from './lib/afterPaint.js';

// Styles load with the page (render-blocking, so nothing flashes unstyled).
// React and the page code load after the first paint: see lib/afterPaint.js.
afterPaint(() => import('./boot.jsx'));

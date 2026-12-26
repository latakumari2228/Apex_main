import './components/ProofStrip.css';
import './home.css';
import afterPaint from '../../lib/afterPaint.js';

// Styles load with the page; React and the page code load after the first paint (lib/afterPaint.js).
afterPaint(() => import('./boot.jsx'));

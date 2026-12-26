// Runs fn once the browser has painted the server-rendered page.
// The page scripts (React + the page's own code) are fetched and run after that first paint,
// so the visitor sees the page straight away instead of waiting for JavaScript to download and run.
export default function afterPaint(fn) {
  const run = () => requestAnimationFrame(() => setTimeout(fn, 0));
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true });
  else run();
}

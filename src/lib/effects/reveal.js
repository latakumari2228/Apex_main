// Reveal-on-scroll ([data-r], .m highlighter, .x strike) and count-ups ([data-to]).
import { $$, reduce } from '../dom.js';

export default function initReveal() {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.16, rootMargin: '0px 0px -6% 0px' });
  $$('[data-r], .m, .x, #sig, #road, .rc').forEach(el => io.observe(el));

  // Count-ups
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, to = +el.dataset.to, pre = el.dataset.pre || '', suf = el.dataset.suf || '';
    cio.unobserve(el); if (!to) return;
    const fin = el.dataset.fin || el.textContent, t0 = performance.now();
    const step = t => { const p = Math.min(1, (t - t0) / (to < 10 ? 1000 : 1800)), v = to * (1 - Math.pow(1 - p, 3)); el.textContent = p < 1 ? pre + Math.round(v) + suf : fin; if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: 0.6 });
  // Start each number at 0 so it counts up when scrolled into view.
  // Skipped for reduced motion; fin is kept once so a second init (StrictMode) never locks in "0".
  if (reduce) return;
  $$('[data-to]').forEach(el => { if (!el.dataset.fin) el.dataset.fin = el.textContent; el.textContent = (el.dataset.pre || '') + '0' + (el.dataset.suf || ''); cio.observe(el); });
}

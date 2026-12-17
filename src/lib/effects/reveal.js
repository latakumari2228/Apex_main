// Reveal-on-scroll ([data-r], .m highlighter, .x strike) and count-ups ([data-to]).
import { $$, reduce } from '../dom.js';

export default function initReveal() {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.16, rootMargin: '0px 0px -6% 0px' });
  $$('[data-r], .m, .x, #sig, #road, .rc').forEach(el => io.observe(el));

  // Count-ups
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, to = +el.dataset.to, pre = el.dataset.pre || '', suf = el.dataset.suf || '';
    cio.unobserve(el); if (reduce || to < 10) return;
    const fin = el.textContent, t0 = performance.now();
    const step = t => { const p = Math.min(1, (t - t0) / 1400), v = to * (1 - Math.pow(1 - p, 3)); el.textContent = p < 1 ? pre + Math.round(v) + suf : fin; if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: 0.6 });
  $$('[data-to]').forEach(el => cio.observe(el));
}

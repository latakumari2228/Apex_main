// Mobile sticky CTA: shows once the hero button is gone, hides when another booking button is on screen.
import { $, $$ } from '../dom.js';

export default function initSticky() {
  const sticky = $('#sticky'), heroBtn = $('#heroBtn'), visBtns = new Set();
  const stickyUpd = () => { const sr = $('#scroller').getBoundingClientRect(); sticky.classList.toggle('on', heroBtn.getBoundingClientRect().bottom < 0 && visBtns.size === 0 && !(sr.top < innerHeight * .5 && sr.bottom > innerHeight * .5)); };
  const bio = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? visBtns.add(e.target) : visBtns.delete(e.target)); stickyUpd(); }, { threshold: 0.4 });
  $$('.btn.book').forEach(b => { if (!b.closest('#sticky, #topbar, #mnav, #modal')) bio.observe(b); });
  addEventListener('scroll', stickyUpd, { passive: true });
}

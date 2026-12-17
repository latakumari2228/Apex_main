// Top bar: goes solid on scroll, houses dropdown, mobile menu.
import { $, $$ } from '../dom.js';

export default function initTopBar() {
  const topbar = $('#topbar');
  const topUpd = () => topbar.classList.toggle('solid', scrollY > 40);
  addEventListener('scroll', topUpd, { passive: true }); topUpd();
  const dd = $('#dd'), ddb = $('button', dd);
  ddb.addEventListener('click', () => { const o = !dd.classList.contains('open'); dd.classList.toggle('open', o); ddb.setAttribute('aria-expanded', o); });
  document.addEventListener('click', e => { if (!dd.contains(e.target)) { dd.classList.remove('open'); ddb.setAttribute('aria-expanded', false); } });
  const menu = $('#menu'), mnav = $('#mnav');
  menu.addEventListener('click', () => { const o = !mnav.classList.contains('open'); mnav.classList.toggle('open', o); menu.setAttribute('aria-expanded', o); });
  $$('a', mnav).forEach(a => a.addEventListener('click', () => { mnav.classList.remove('open'); menu.setAttribute('aria-expanded', false); }));
}

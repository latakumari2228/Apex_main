// Booking pop-up: every .book button opens it. Set CALENDAR_URL in src/config/site.js.
import { $, $$ } from '../dom.js';
import { CALENDAR_URL } from '../../config/site.js';
import { lazyCalendar } from '../calendarEmbed.js';

export default function initModal() {
  const modal = $('#modal'), calLink = $('#calLink'), mctx = $('#mctx');
  if (CALENDAR_URL) { calLink.href = CALENDAR_URL; calLink.target = '_blank'; calLink.rel = 'noopener'; }
  const loadCal = lazyCalendar($('#calFrame'), CALENDAR_URL, $('#calLoading'), modal);
  let lastFocus = null;
  const openM = ctx => { lastFocus = document.activeElement; mctx.textContent = ctx || ''; mctx.classList.toggle('on', !!ctx); modal.classList.add('on'); loadCal(); $('#mclose').focus(); };
  const closeM = () => { modal.classList.remove('on'); lastFocus && lastFocus.focus(); };
  $$('.book').forEach(b => b.addEventListener('click', e => { e.preventDefault(); openM(b.dataset.ctx); }));
  $('#mclose').addEventListener('click', closeM);
  modal.addEventListener('click', e => { if (e.target === modal) closeM(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('on')) closeM(); });
  calLink.addEventListener('click', e => { if (!CALENDAR_URL) e.preventDefault(); });
}

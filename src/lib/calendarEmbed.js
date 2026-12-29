// Calendly (or Cal.com) inline embed for the booking pop-up and the inline calendar.
// The calendar is warmed before anyone asks for it: on the visitor's first scroll, tap, key press or
// mouse move (the inline calendar: once it comes near the screen), and straight away when a Book
// button is hovered, focused or touched. Opening the pop-up then only reveals it. Nothing from
// Calendly loads while the page itself is loading.
export function calendarEmbedUrl(url) {
  try {
    const u = new URL(url);
    if (/(^|\.)calendly\.com$/i.test(u.hostname)) {
      // embed_domain makes Calendly post its calendly.* messages (page_height, event_scheduled) to this page.
      u.searchParams.set('embed_domain', location.hostname);
      u.searchParams.set('embed_type', 'Inline');
      u.searchParams.set('hide_gdpr_banner', '1');
    } else if (/(^|\.)cal\.com$/i.test(u.hostname)) {
      u.searchParams.set('embed', 'true');
    }
    return u.toString();
  } catch {
    return '';
  }
}

const BOOK = '.book,[data-book]';

// Runs fn once, on the visitor's first scroll, tap, key press or mouse move: the same moment the
// tracking tags load (window.__firstInteraction, set up in each page's <head>).
export function onFirstInteraction(fn) {
  if (typeof window === 'undefined') return;
  if (window.__firstInteraction) { window.__firstInteraction(fn); return; }
  let done = false;
  const opts = { capture: true, passive: true };
  const evs = ['scroll', 'wheel', 'pointerdown', 'touchstart', 'keydown', 'mousemove'];
  const go = () => { if (done) return; done = true; evs.forEach(ev => removeEventListener(ev, go, opts)); setTimeout(fn, 0); };
  evs.forEach(ev => addEventListener(ev, go, opts));
}

// Calls fn once: as soon as a Book button is hovered, focused or touched, or else on the first
// interaction. With near (an element): when that element comes within ~800px of the screen instead.
export function warmCalendarSoon(fn, near) {
  let done = false, io = null;
  const go = () => { if (done) return; done = true; off(); fn(); };
  const onIntent = e => { if (e.target && e.target.closest && e.target.closest(BOOK)) go(); };
  const evs = ['pointerover', 'focusin', 'touchstart'];
  const off = () => { evs.forEach(ev => document.removeEventListener(ev, onIntent, true)); if (io) io.disconnect(); };
  evs.forEach(ev => document.addEventListener(ev, onIntent, { capture: true, passive: true }));
  if (near && typeof IntersectionObserver !== 'undefined') {
    io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) go(); }, { rootMargin: '800px 0px' });
    io.observe(near);
  } else onFirstInteraction(go);
  return go;
}

// Gives the iframe its src once and reveals it as soon as Calendly has drawn the calendar
// (calendly.event_type_viewed, or a real calendly.page_height), never on a timer.
// Calendly's load event and its first page_height (26px) arrive before anything is drawn, so they
// don't count; for Cal.com, which posts no calendly.* messages, the load event does.
//
// host: the closed pop-up. Calendly draws nothing inside a display:none box, so while it warms
// the pop-up is laid out but invisible until the calendar has drawn (or the pop-up opens).
//
// Returns open(): call it when the pop-up opens (starts loading if it hasn't yet).
export function lazyCalendar(iframe, url, loadingEl, host) {
  if (!iframe || !url) return () => {};
  if (iframe.__openCal) return iframe.__openCal; // already set up (React StrictMode runs effects twice in dev)
  const isCalendly = /calendly\.com/i.test(url);
  let started = false, shown = false, opened = false;
  const show = () => {
    if (shown) return; shown = true;
    iframe.style.opacity = '1';
    if (loadingEl) loadingEl.style.visibility = 'hidden';
    removeEventListener('message', onMsg);
    if (!opened) warmHost(false); // drawn: the closed pop-up can go back to display:none; the calendar stays drawn
  };
  const onMsg = e => {
    if (e.source !== iframe.contentWindow) return;
    const d = e.data, ev = d && d.event;
    if (ev === 'calendly.event_type_viewed' || ev === 'calendly.date_and_time_selected' ||
        (ev === 'calendly.page_height' && parseInt(d.payload && d.payload.height, 10) > 200)) show();
  };
  // Opacity 0, not visibility:hidden: Chrome stops drawing cross-origin frames it considers hidden.
  // inert keeps the invisible pop-up out of clicks, Tab and screen readers; no blur while it warms.
  const warmHost = on => {
    if (!host) return;
    const s = host.style, v = on ? null : '';
    s.display = v ?? 'flex'; s.opacity = v ?? '0'; s.pointerEvents = v ?? 'none';
    s.backdropFilter = s.webkitBackdropFilter = v ?? 'none'; s.background = v ?? 'transparent';
    host.inert = on;
  };
  const start = () => {
    if (started) return;
    const src = calendarEmbedUrl(url);
    if (!src) return;
    started = true;
    if (!opened) warmHost(true);
    addEventListener('message', onMsg);
    if (!isCalendly) iframe.addEventListener('load', show, { once: true });
    iframe.src = src;
  };
  const open = () => { opened = true; warmHost(false); start(); };
  warmCalendarSoon(start, host ? null : iframe); // no pop-up (the inline calendar): load it as it comes near the screen
  iframe.__openCal = open;
  return open;
}

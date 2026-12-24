// Calendly (or Cal.com) inline embed for the booking pop-up.
// The iframe is only given its src the first time the pop-up opens.
export function calendarEmbedUrl(url) {
  try {
    const u = new URL(url);
    if (/(^|\.)calendly\.com$/i.test(u.hostname)) {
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

// Returns a function to call on every open; loads the iframe once.
export function lazyCalendar(iframe, url) {
  let started = false;
  return () => {
    if (started || !iframe || !url) return;
    const src = calendarEmbedUrl(url);
    if (!src) return;
    started = true;
    // "Loading calendar…" sits behind the iframe; Calendly's page covers it once drawn
    // (its load event fires before it paints, so hiding the text then would leave a blank box).
    iframe.addEventListener('load', () => { iframe.style.opacity = '1'; }, { once: true });
    iframe.src = src;
  };
}

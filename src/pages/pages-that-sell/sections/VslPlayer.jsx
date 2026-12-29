import { useEffect, useRef, useState } from 'react';
import { VIDEO } from '../config/site.js';
import { VIDEO_FILE, VSL_POSTER } from '../assets/index.js';
import { toEmbedUrl } from '../lib/links.js';
import { onFirstInteraction } from '../../../lib/calendarEmbed.js';

const EMBED = toEmbedUrl(VIDEO.url);
const FILE = VIDEO_FILE || (/\.(mp4|webm|mov)(\?|$)/i.test(VIDEO.url) ? VIDEO.url : '');
const POSTER = VIDEO.poster || VSL_POSTER || undefined;
const HAS_VIDEO = !!(EMBED || FILE);

// The video box inside the browser frame. Starts playing on its own, muted (browsers only allow
// muted autoplay). Visitors tap the player's sound button to unmute.
export default function VslPlayer({ onMinutes }) {
  const [playing, setPlaying] = useState(HAS_VIDEO);
  const has = HAS_VIDEO;
  const coverRef = useRef(null);
  // The YouTube player (from another server) loads on the visitor's first scroll, tap, key press or
  // mouse move, so none of its code runs while the page loads; the blue cover shows until then.
  // It also sizes itself once, when it loads. Loading it while the frame is off-screen or still
  // settling (mobile) leaves the video as a small box in the corner, so it also waits until the
  // frame is near the viewport and has its real size.
  const [woke, setWoke] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => { if (EMBED) onFirstInteraction(() => setWoke(true)); }, []);

  useEffect(() => {
    const el = coverRef.current;
    if (!el || ready || !woke) return;
    if (typeof IntersectionObserver === 'undefined') { setReady(true); return; }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && el.getBoundingClientRect().width > 0) {
          requestAnimationFrame(() => setReady(true));
          io.disconnect();
        }
      },
      { rootMargin: '200px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ready, woke]);

  // Reload the player if the frame changes width a lot after it loaded (phone rotation, desktop ->
  // mobile view), otherwise it keeps its old layout as a small box in the corner.
  const [reloadKey, setReloadKey] = useState(0);
  useEffect(() => {
    const el = coverRef.current;
    if (!el || !ready || typeof ResizeObserver === 'undefined') return;
    let lastW = el.clientWidth, tm;
    const ro = new ResizeObserver(() => {
      clearTimeout(tm);
      tm = setTimeout(() => {
        const w = el.clientWidth;
        if (!w || Math.abs(w - lastW) < 80) return;
        lastW = w;
        setReloadKey((k) => k + 1);
      }, 300);
    });
    ro.observe(el);
    return () => { ro.disconnect(); clearTimeout(tm); };
  }, [ready]);

  return (
    <div className="vsl-cover" ref={coverRef} style={{ overflow: 'hidden' }}>
      {FILE && !playing && (
        <video
          src={`${FILE}#t=0.5`}
          poster={POSTER}
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
          onLoadedMetadata={(e) => onMinutes?.(Math.max(1, Math.round(e.currentTarget.duration / 60)))}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.55 }}
        />
      )}
      {playing && EMBED && ready && (
        <iframe
          key={reloadKey}
          className="vsl-media"
          width="1280"
          height="720"
          src={`${EMBED}${EMBED.includes('?') ? '&' : '?'}autoplay=1&mute=1&playsinline=1&muted=1`}
          title="Pages That Sell video"
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
        />
      )}
      {playing && !EMBED && FILE && (
        <video
          src={FILE}
          poster={POSTER}
          autoPlay
          muted
          controls
          playsInline
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            background: '#000',
            objectFit: 'contain',
          }}
        />
      )}
      {!playing && (
        <button
          className="play"
          aria-label="Play video"
          data-track="vsl-play"
          onClick={() => setPlaying(true)}
          style={{ position: 'relative', zIndex: 1 }}
        >
          <svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true">
            <path d="M8 5.5v13l11-6.5z" fill="#255DC8" />
          </svg>
        </button>
      )}
      {playing && !has && (
        <p style={{ position: 'relative', color: '#fff', fontWeight: 600, padding: '0 24px', textAlign: 'center' }}>
          The video is coming soon. Book the audit and we'll walk you through it live.
        </p>
      )}
    </div>
  );
}

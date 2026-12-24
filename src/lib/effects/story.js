// Origin story: one set of dots (people) re-forms for each of the 5 chapters as you scroll.
import { $, $$, reduce } from '../dom.js';
import { IDEAS, LABELS } from '../../data/story.js';

export default function initStory() {
  const scene = $('#scene'), sln = $('#sln'), scroller = $('#scroller'), caps = $$('.cap'), railB = $$('#rail button');
  const ND = 36;
  const dots = Array.from({ length: ND }, (_, i) => { const d = document.createElement('span'); d.className = 'pd'; d.style.setProperty('--d', (i * 0.014) + 's'); scene.appendChild(d); return d; });
  const ideas = IDEAS.map(t => { const d = document.createElement('span'); d.className = 'idea th'; d.textContent = t; scene.appendChild(d); return d; });
  const labs = LABELS.map(([t, c, x, y, ch]) => { const d = document.createElement('span'); d.className = 'sl ' + c; d.innerHTML = t; d.style.left = x + '%'; d.style.top = y + '%'; d.dataset.ch = ch.join(','); scene.appendChild(d); return d; });
  const hb = labs.filter(l => l.classList.contains('hb'));
  [['#255DC8', '#fff'], ['#FF5A36', '#fff'], ['#C6FF3D', '#0B0D12']].forEach(([bg, fg], i) => { hb[i].style.background = bg; hb[i].style.color = fg; });
  // Positions go into --x/--y (px) and are applied with translate3d, so the move runs on the
  // compositor instead of re-laying out every dot each frame (left/top animation was the mobile jank).
  let W = 0, H = 0;
  const pos = (el, x, y) => { el.style.setProperty('--x', (x * W / 100).toFixed(1) + 'px'); el.style.setProperty('--y', (y * H / 100).toFixed(1) + 'px'); };
  const setDot = (d, x, y, cls, s = 1, o = 1) => { pos(d, x, y); d.className = 'pd ' + cls; d.style.setProperty('--s', s); d.style.setProperty('--o', o); };
  const setIdea = (el, x, y, cls) => { pos(el, x, y); el.className = 'idea ' + cls; };
  let ch = -1;
  const layout = c => {
    W = scene.clientWidth; H = scene.clientHeight;
    const ar = W / H; // keep circles round
    const narrow = W < 520;
    let lines = '';
    const X = v => (v * W / 100).toFixed(1), Y = v => (v * H / 100).toFixed(1);
    if (c === 0) {
      setDot(dots[0], 50, 60, 'l pulse', narrow ? 2.4 : 2.8);
      for (let i = 1; i < ND; i++) setDot(dots[i], 50, 60, 'g', .4, 0);
      const P = narrow ? [[26, 12], [74, 12], [24, 30], [76, 30]] : [[18, 30], [36, 13], [64, 13], [82, 30]];
      ideas.forEach((el, i) => setIdea(el, P[i][0], P[i][1], 'th'));
      P.forEach(([x, y]) => { lines += `<path d="M${X(x)} ${Y(y + 5)} Q ${X((x + 50) / 2)} ${Y((y + 60) / 2 + 6)} ${X(50)} ${Y(55)}" stroke="#6B7590" stroke-dasharray="3 5" fill="none" stroke-width="1.4"/>`; });
    }
    if (c === 1) {
      const XS = [14, 38, 62, 86];
      const IY = i => narrow ? (i % 2 ? 19 : 9) : 14;
      ideas.forEach((el, i) => setIdea(el, XS[i], IY(i), 'sm'));
      for (let k = 0; k < 4; k++) for (let j = 0; j < 7; j++) {
        const i = 1 + k * 7 + j, a = j === 0 ? 0 : (j - 1) / 6 * Math.PI * 2, r = j === 0 ? 0 : (narrow ? 6.5 : 6);
        setDot(dots[i], XS[k] + r * Math.cos(a), 48 + r * Math.sin(a) * ar, 'g');
        if (j === 0) lines += `<path d="M${X(XS[k])} ${Y(IY(k) + 5)} L${X(XS[k])} ${Y(37)}" stroke="#E5484D" stroke-dasharray="3 4" stroke-width="1.5"/>`;
      }
      setDot(dots[0], 50, 86, 'l', 1.6);
      for (let i = 29; i < ND; i++) setDot(dots[i], 50, 86, 'g', .4, 0);
    }
    if (c === 2) {
      const R = narrow ? 28 : 24;
      for (let i = 1; i < ND; i++) { const a = -Math.PI / 2 + (i - 1) / (ND - 1) * Math.PI * 2; setDot(dots[i], 50 + R * Math.cos(a), 50 + R * Math.sin(a) * ar, 'b'); }
      setDot(dots[0], 50, 48, 'l pulse', 2.4);
      const C = [[13, 22], [87, 22], [13, 80], [87, 80]];
      ideas.forEach((el, i) => setIdea(el, C[i][0], C[i][1], 'sm'));
      C.forEach(([x, y]) => { const dx = 50 - x, dy = (50 - y) / ar, L = Math.hypot(dx, dy), ex = 50 - dx / L * (R + 3), ey = 50 - dy / L * (R + 3) * ar; lines += `<path d="M${X(x)} ${Y(y + (y < 50 ? 4 : -4))} L${X(ex)} ${Y(ey)}" stroke="#C6FF3D" stroke-width="1.6" stroke-dasharray="5 4"/>`; });
    }
    if (c === 3) {
      const cols = 7, rows = 5, gx = narrow ? 11 : 9.5, gy = gx * ar * .95;
      for (let i = 0; i < 35; i++) { const r = Math.floor(i / cols), k = i % cols; setDot(dots[i], 50 + (k - 3) * gx, 46 + (r - 2) * gy, i === 17 ? 'l' : 'b', 1.15); }
      setDot(dots[35], 50, 46, 'b', .4, 0);
      ideas.forEach(el => setIdea(el, 50, 46, 'sm dim'));
    }
    if (c === 4) {
      for (let i = 0; i <= 10; i++) setDot(dots[i], 10 + i * 8, 50, i < 7 ? 'b' : i === 7 ? 'l pulse' : i === 10 ? 'st' : 'o', i === 7 ? 1.8 : i === 10 ? 2 : 1);
      for (let i = 11; i < ND; i++) setDot(dots[i], 66, 50, 'b', .4, 0);
      ideas.forEach(el => setIdea(el, 88, 50, 'sm dim'));
      lines += `<path d="M${X(10)} ${Y(50)} L${X(66)} ${Y(50)}" stroke="#4C84EE" stroke-width="2.5"/><path d="M${X(66)} ${Y(50)} L${X(90)} ${Y(50)}" stroke="#8FB0FF" stroke-width="1.6" stroke-dasharray="4 4"/>`;
    }
    sln.setAttribute('viewBox', `0 0 ${W} ${H}`);
    sln.innerHTML = `<g fill="none">${lines}</g>`;
    requestAnimationFrame(() => { const g = sln.querySelector('g'); g && g.classList.add('on'); });
    labs.forEach(l => l.classList.toggle('on', l.dataset.ch.split(',').includes(String(c))));
  };
  const setCh = c => {
    if (c === ch) return; ch = c;
    caps.forEach((p, i) => p.classList.toggle('on', i === c));
    railB.forEach((b, i) => $('b', b).style.transform = `scaleX(${i <= c ? 1 : 0})`);
    $('#railN').textContent = (c + 1) + ' / 5';
    sln.querySelector('g') && sln.querySelector('g').classList.remove('on');
    setTimeout(() => layout(c), sln.innerHTML ? 120 : 0);
  };
  let raf = 0, visible = true;
  const storyUpd = () => {
    raf = 0;
    const r = scroller.getBoundingClientRect(), span = r.height - innerHeight;
    const p = Math.max(0, Math.min(0.999, -r.top / span));
    setCh(Math.floor(p * 5));
  };
  const onScroll = () => { if (visible && !raf) raf = requestAnimationFrame(storyUpd); };
  railB.forEach((b, i) => b.addEventListener('click', () => {
    const span = scroller.offsetHeight - innerHeight;
    scrollTo({ top: scroller.getBoundingClientRect().top + scrollY + span * (i + .5) / 5, behavior: reduce ? 'auto' : 'smooth' });
  }));
  addEventListener('scroll', onScroll, { passive: true });
  // Off-screen: skip scroll work and pause the looping ripple.
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    scene.classList.toggle('paused', !visible);
    if (visible) onScroll();
  }).observe(scroller);
  // Re-layout only when the scene really changes size.
  let lw = scene.clientWidth, lh = scene.clientHeight;
  new ResizeObserver(() => {
    const w = scene.clientWidth, h = scene.clientHeight;
    if (w === lw && h === lh) return; lw = w; lh = h;
    if (ch < 0) return;
    const c = ch; ch = -1; setCh(c);
  }).observe(scene);
  // First frame: place everything without a fly-in from the corner.
  scene.classList.add('nt');
  storyUpd();
  setTimeout(() => requestAnimationFrame(() => scene.classList.remove('nt')), 60);
}

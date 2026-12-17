// Hero: headline stagger, live ecosystem (beams + panel), revenue core, hook test, order counter.
import { $, $$, reduce, tick } from '../dom.js';
import { HOUSES } from '../../data/hero.js';

export default function initHero() {
  const h1 = $('#h1');
  const words = h1.textContent.split(/(\s+)/);
  h1.textContent = '';
  words.forEach(t => { if (/^\s+$/.test(t)) { h1.append(t); return; } if (!t) return; const s = document.createElement('span'); s.className = 'w'; s.textContent = t; h1.append(s); });
  $$('.w', h1).forEach((w, i) => w.style.transitionDelay = (i * 0.06) + 's');
  requestAnimationFrame(() => setTimeout(() => $('.hero').classList.add('go'), 300));
  setTimeout(() => $$('.hero .pm').forEach(m => m.classList.add('in')), 1300);

  const map = $('#map'), beams = $('#beams'), core = $('#core'), cards = $$('.hc', map), pbody = $('#pbody'), tabs3 = $('#tabs3'), tb = $$('button', tabs3);
  let hi = 0, ecoAuto = !reduce, ecoT = null;
  const drawBeams = () => {
    const mr = map.getBoundingClientRect(); if (!mr.width) return;
    const cr = core.getBoundingClientRect(), cx = cr.left - mr.left + cr.width / 2, cy = cr.top - mr.top + cr.height / 2, rad = cr.width / 2;
    beams.setAttribute('viewBox', `0 0 ${mr.width} ${mr.height}`);
    let s = '<defs>';
    cards.forEach((c, j) => { const r = c.getBoundingClientRect(); s += `<linearGradient id="bg${j}" gradientUnits="userSpaceOnUse" x1="${r.left - mr.left + r.width / 2}" y1="${r.top - mr.top + r.height / 2}" x2="${cx}" y2="${cy}"><stop offset="0" stop-color="${HOUSES[j].c}"/><stop offset="1" stop-color="#8FB0FF"/></linearGradient>`; });
    s += '</defs>';
    cards.forEach((c, j) => {
      const r = c.getBoundingClientRect();
      let x = r.left - mr.left + r.width / 2, y = r.top - mr.top + r.height / 2;
      const dx = cx - x, dy = cy - y, L = Math.hypot(dx, dy) || 1;
      // start at the card edge, end at the core edge
      const ex = cx - dx / L * rad * .92, ey = cy - dy / L * rad * .92;
      const k = Math.min(Math.abs(r.width / 2 / (dx / L || 1e-6)), Math.abs(r.height / 2 / (dy / L || 1e-6)));
      x += dx / L * k; y += dy / L * k;
      const bend = (j === 2 ? 0 : (y < cy ? 1 : -1)) * 0.22;
      const qx = (x + ex) / 2 - dy * bend, qy = (y + ey) / 2 + dx * bend;
      const d = `M${x.toFixed(1)} ${y.toFixed(1)} Q${qx.toFixed(1)} ${qy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
      s += `<g class="${j === hi ? 'on' : ''}" style="color:${HOUSES[j].c}"><path class="base" d="${d}" stroke="url(#bg${j})"/><path class="pl" d="${d}" pathLength="100" stroke="${HOUSES[j].c}"/><path class="pl" d="${d}" pathLength="100" stroke="${HOUSES[j].c}" style="animation-delay:-${j === hi ? .65 : 1.3}s"/><path class="pl2" d="${d}" pathLength="100"/></g>`;
    });
    beams.innerHTML = s;
  };
  const showHouse = (i, user) => {
    hi = i; const h = HOUSES[i];
    cards.forEach((c, j) => c.setAttribute('aria-pressed', j === i));
    $$('g', beams).forEach((g, j) => g.classList.toggle('on', j === i));
    $('#panel').style.setProperty('--hc', h.c); $('#panel').style.setProperty('--hct', h.ct);
    tb.forEach((b, j) => { b.classList.toggle('on', j === i); b.classList.toggle('done', j < i); b.setAttribute('aria-selected', j === i); });
    pbody.innerHTML = `<div class="sw" style="display:flex;flex-direction:column;gap:13px"><span class="tg">${h.tag}</span><h3>${h.name}</h3><p class="pl1">${h.line}</p><ul>${h.pts.map(p => `<li>${tick}<span>${p}</span></li>`).join('')}</ul><div class="fig"><b>${h.fig}</b><span>${h.figl}</span></div><a class="go" href="${h.link}" target="_blank" rel="noopener">${h.go} <span>→</span></a></div>`;
    if (user) { ecoAuto = false; tabs3.classList.add('paused'); clearTimeout(ecoT); }
    else if (ecoAuto) { clearTimeout(ecoT); ecoT = setTimeout(() => showHouse((hi + 1) % 3), 5200); }
  };
  cards.forEach((c, i) => c.addEventListener('click', () => showHouse(i, true)));
  tb.forEach((b, i) => b.addEventListener('click', () => showHouse(i, true)));
  new ResizeObserver(drawBeams).observe(map);
  showHouse(0);
  // core revenue + ROAS: a real client's 11 months (₹2.5L → ₹45L), replayed in 7 seconds
  const coreRev = $('#coreRev'), coreMo = $('#coreMo'), roasEl = $('#roas');
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  let lastMo = -1;
  const coreLoop = t => {
    const T = 9000, ph = (t % T) / 7000, p = ease(Math.min(1, ph));
    const v = 2.5 + (45 - 2.5) * p, mo = Math.round(p * 11);
    coreRev.textContent = '₹' + (v < 10 ? v.toFixed(1) : Math.round(v)) + 'L';
    coreMo.textContent = 'month ' + mo;
    roasEl.textContent = (2.1 + (4.7 - 2.1) * p).toFixed(1) + 'x';
    if (mo !== lastMo) { lastMo = mo; core.classList.add('hit'); setTimeout(() => core.classList.remove('hit'), 180); }
    requestAnimationFrame(coreLoop);
  };
  if (reduce) { coreRev.textContent = '₹45L'; coreMo.textContent = 'month 11'; roasEl.textContent = '4.7x'; } else requestAnimationFrame(coreLoop);
  // Hook House: three hooks tested, one wins
  const hooks = $$('#hooks li');
  let hs = 0;
  const hookStep = () => {
    hooks.forEach(l => l.className = '');
    if (hs < 3) hooks.forEach((l, j) => { if (j < hs) l.className = 'x'; if (j === hs) l.className = 't'; });
    else { hooks[0].className = 'x'; hooks[1].className = 'x'; hooks[2].className = 'w'; hooks[2].querySelector('em').textContent = 'winner ✓'; }
    if (hs === 0) hooks[2].querySelector('em').textContent = 'hook 3';
    hs = (hs + 1) % 5;
  };
  hookStep(); if (!reduce) setInterval(hookStep, 1200); else { hs = 3; hookStep(); }
  // Pages That Sell: every click is an order
  let orders = 0;
  $('#cur').addEventListener('animationiteration', () => { orders++; $('#orders').textContent = orders; const o = $('#ord'); o.classList.remove('pop'); void o.offsetWidth; o.classList.add('pop'); });
}

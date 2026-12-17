// The loop: 5 steps around a ring, auto-advances once on screen.
import { $, $$, reduce } from '../dom.js';
import { LOOP } from '../../data/loop.js';

export default function initLoop() {
  const ring2 = $('#ring2'), lptx = $('#lptx');
  let li = 0, loopT = null;
  LOOP.forEach((st, i) => {
    const a = -Math.PI / 2 + (i / LOOP.length) * Math.PI * 2, x = 50 + 43 * Math.cos(a), y = 50 + 43 * Math.sin(a);
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'st2'; b.style.left = x + '%'; b.style.top = y + '%'; b.style.setProperty('--hc', st.c);
    b.innerHTML = `<span class="n">0${i + 1}</span><b>${st.who === 'All three houses' ? 'All houses' : st.who}</b><small>${st.s}</small>`;
    b.addEventListener('click', () => { showLoop(i); stopLoop(); });
    ring2.appendChild(b);
  });
  const sts = $$('.st2', ring2);
  const showLoop = i => {
    li = (i + LOOP.length) % LOOP.length; const st = LOOP[li];
    sts.forEach((b, j) => b.setAttribute('aria-pressed', j === li));
    lptx.innerHTML = `<div class="sw"><span class="who" style="background:${st.bg};color:${st.t}">Step ${li + 1} · ${st.who}</span><h3>${st.h}</h3><p>${st.p}</p></div>`;
    $('#lpN').textContent = (li + 1) + ' / ' + LOOP.length;
  };
  const stopLoop = () => { if (loopT) { clearInterval(loopT); loopT = null; } };
  $('#lpPrev').addEventListener('click', () => { stopLoop(); showLoop(li - 1); });
  $('#lpNext').addEventListener('click', () => { stopLoop(); showLoop(li + 1); });
  showLoop(0);
  new IntersectionObserver((es, ob) => es.forEach(e => { if (e.isIntersecting && !reduce) { loopT = setInterval(() => showLoop(li + 1), 4800); ob.disconnect(); } }), { threshold: 0.4 }).observe(ring2);
}

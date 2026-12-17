// The group chat: five problems, then the same week at Apex.
import { $, $$, reduce } from '../dom.js';
import { CHAT } from '../../data/chat.js';

export default function initChat() {
  const pg = $('#pg'), msgs = $('#msgs'), typing = $('#typing'), prs = $$('.pr'), cntEl = $('#cnt'), nudge2 = $('#nudge2');
  let runId = 0, view = 'today', started = false;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const playChat = async v => {
    const id = ++runId; view = v; const S = CHAT[v];
    pg.dataset.v = v;
    $$('.sw2 button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v));
    $('#chT').textContent = S.title; $('#chS').textContent = S.sub; $('#chAv').textContent = S.av; $('#sideT').textContent = S.side;
    $$('.msg', msgs).forEach(m => m.remove());
    prs.forEach(p => p.classList.remove('hit', 'fixed'));
    nudge2.classList.remove('on'); $('#pban').className = 'pban';
    let n = 0; cntEl.textContent = `0 / 5 ${v === 'today' ? 'problems' : 'fixed'}`;
    for (const m of S.m) {
      if (id !== runId) return;
      if (!m.sys) {
        typing.classList.toggle('me', !!m.me); $('#typW').textContent = m.me ? '' : m.w.split(' · ')[0] + ' is typing';
        typing.classList.add('on'); msgs.appendChild(typing);
        await sleep(reduce ? 0 : 700 + Math.min(900, m.t.length * 14));
        if (id !== runId) return;
        typing.classList.remove('on');
      } else await sleep(reduce ? 0 : 900);
      const el = document.createElement('div');
      el.className = 'msg' + (m.me ? ' me' : '') + (m.sys ? ' sys' : '');
      if (!m.me && !m.sys) { el.style.setProperty('--sc', m.c); const b = document.createElement('b'); b.textContent = m.w; el.appendChild(b); }
      if (m.tm) { const t = document.createElement('time'); t.textContent = m.tm; el.appendChild(t); }
      el.appendChild(document.createTextNode(m.t));
      if (m.p !== undefined) { const f = document.createElement('span'); f.className = 'fl' + (v === 'apex' ? ' ok' : ''); f.textContent = (v === 'apex' ? '✓ Fixes problem ' : '⚠ Problem ') + (m.p + 1); el.appendChild(document.createElement('br')); el.appendChild(f); }
      msgs.insertBefore(el, typing);
      if (m.p !== undefined) { await sleep(reduce ? 0 : 250); prs[m.p].classList.add(v === 'apex' ? 'fixed' : 'hit'); const pb = $('#pban'); pb.className = 'pban on' + (v === 'apex' ? ' ok' : ''); pb.innerHTML = `<b>${v === 'apex' ? '✓ Fixed' : '⚠ Problem'} 0${m.p + 1}</b>${v === 'apex' ? $('.fx', prs[m.p]).textContent.replace('Fixed: ', '') : $('h4', prs[m.p]).textContent}`; n++; cntEl.textContent = `${n} / 5 ${v === 'today' ? 'problems' : 'fixed'}`; }
      await sleep(reduce ? 0 : 650);
    }
    if (id === runId && v === 'today') nudge2.classList.add('on');
  };
  $$('.sw2 button').forEach(b => b.addEventListener('click', () => playChat(b.dataset.v)));
  $('#replay').addEventListener('click', () => playChat(view));
  $('#goApex').addEventListener('click', () => playChat('apex'));
  new IntersectionObserver((es, ob) => es.forEach(e => { if (e.isIntersecting && !started) { started = true; playChat('today'); ob.disconnect(); } }), { threshold: 0.35 }).observe(pg);
}

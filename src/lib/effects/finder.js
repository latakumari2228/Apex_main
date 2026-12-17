// Finder: revenue slider + need chips -> which houses to start with.
import { $, $$ } from '../dom.js';
import { NEEDS, PHASE } from '../../data/finder.js';

export default function initFinder() {
  const rev = $('#rev'), out = $('#out'), chips = $$('.chip'), fdBtn = $('#fdBtn');
  const MAXL = 200, toL = v => Math.pow(MAXL, v / 1000);
  const fmt = l => l >= 100 ? '₹' + (l / 100).toFixed(1).replace('.0', '') + ' Cr' : '₹' + (l < 10 ? l.toFixed(1).replace('.0', '') : Math.round(l)) + 'L';
  const fdUpd = () => {
    const l = toL(+rev.value), f = fmt(l), p = l < 10 ? 0 : l < 50 ? 1 : 2, ph = PHASE[p];
    out.innerHTML = f + ' <small>/ month</small>';
    rev.style.setProperty('--p', (rev.value / 10) + '%');
    $('#phl').innerHTML = `That's <b>${ph.n}</b>, the ${ph.d} phase.`;
    const rs = [[], [], []];
    const sel = chips.filter(c => c.getAttribute('aria-pressed') === 'true').map(c => c.dataset.k);
    sel.forEach(k => rs[NEEDS[k][0]].push(NEEDS[k][1]));
    if (!sel.length) ph.base.forEach(([h, t]) => rs[h].push(t));
    else if (!rs[0].length) rs[0].push('Runs the ads that everything else feeds');
    const names = ['Apex Performance', 'Hook House', 'Pages That Sell'], on = [];
    rs.forEach((r, i) => {
      const el = $('#hc' + i), ul = $('ul', el);
      el.classList.toggle('on', r.length > 0);
      ul.innerHTML = r.length ? r.map(t => `<li>${t}</li>`).join('') : '<li class="skip" style="list-style:none">Not first. Maybe later.</li>';
      if (r.length) on.push(names[i]);
    });
    const lst = on.length > 1 ? on.slice(0, -1).join(', ') + ' and ' + on[on.length - 1] : on[0];
    $('#fdh').textContent = `For a ${f}/month brand, we'd start with ${lst}.`;
    fdBtn.innerHTML = `Book my audit: ${on.length === 3 ? 'all three houses' : lst} <span class="ar">→</span>`;
    fdBtn.dataset.ctx = `You picked: ${f}/month, ${ph.n}. Suggested start: ${lst}.`;
  };
  rev.addEventListener('input', fdUpd);
  chips.forEach(c => c.addEventListener('click', () => { c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') !== 'true'); fdUpd(); }));
  fdUpd();
}

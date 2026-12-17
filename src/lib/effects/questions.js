// Questions: open/close answers and live search.
import { $, $$ } from '../dom.js';

export default function initQuestions() {
  const qas = $$('.qa');
  const toggleQa = (qa, force) => {
    const open = force !== undefined ? force : !qa.classList.contains('open');
    qa.classList.toggle('open', open); $('.q', qa).setAttribute('aria-expanded', open);
    if (open) $$('.m, .x', qa).forEach(m => setTimeout(() => m.classList.add('in'), 200));
  };
  qas.forEach(qa => $('.q', qa).addEventListener('click', () => toggleQa(qa)));
  const q = $('#q');
  q.addEventListener('input', () => {
    const t = q.value.trim().toLowerCase(); let shown = 0;
    qas.forEach(qa => { const hit = !t || qa.textContent.toLowerCase().includes(t); qa.style.display = hit ? '' : 'none'; if (hit) shown++; if (t && hit) toggleQa(qa, true); });
    $('#none').style.display = shown ? 'none' : 'block';
  });
}

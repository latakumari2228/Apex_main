// Idle toast, shown once after 14s of no activity.
import { $ } from '../dom.js';

export default function initToast() {
  let idleT = null, toasted = false;
  const resetIdle = () => { if (toasted) return; clearTimeout(idleT); idleT = setTimeout(() => { if ($('#modal').classList.contains('on')) return; toasted = true; const t = $('#toast'); t.classList.add('on'); setTimeout(() => t.classList.remove('on'), 4200); }, 14000); };
  ['scroll', 'pointermove', 'keydown', 'touchstart'].forEach(ev => addEventListener(ev, resetIdle, { passive: true }));
  resetIdle();
}

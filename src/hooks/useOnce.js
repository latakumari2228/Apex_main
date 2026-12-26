import { useEffect } from 'react';

// Runs a section's script once, after React has put the section on the page.
// The guard keeps it from running twice (React StrictMode, hot reload), so
// listeners and animations are never doubled up.
//
// Each script runs in its own short task, in the order React asked for them, so the
// browser can paint and answer taps in between instead of one long block after hydration.
const started = new Set();
const queue = [];
let draining = false;

function drain() {
  const init = queue.shift();
  try {
    if (init) init();
  } catch (e) {
    setTimeout(() => { throw e; }); // still reported, without stopping the scripts after it
  }
  if (queue.length) setTimeout(drain, 0);
  else draining = false;
}

export function useOnce(init) {
  useEffect(() => {
    if (started.has(init)) return;
    started.add(init);
    queue.push(init);
    if (!draining) {
      draining = true;
      setTimeout(drain, 0);
    }
  }, [init]);
}

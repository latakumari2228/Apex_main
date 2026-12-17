import { useEffect } from 'react';

// Runs a section's script once, after React has put the section on the page.
// The guard keeps it from running twice (React StrictMode, hot reload), so
// listeners and animations are never doubled up.
const started = new Set();

export function useOnce(init) {
  useEffect(() => {
    if (started.has(init)) return;
    started.add(init);
    init();
  }, [init]);
}

import { useSyncExternalStore } from 'react';

// The portfolio opens in its animated mode. Visitors can switch to reduced
// motion at any time using the visible control.
let reduced = false;
try { reduced = localStorage.getItem('portfolio-motion') === 'reduced'; } catch {}
document.documentElement.dataset.motion = reduced ? 'reduced' : 'full';
const listeners = new Set<() => void>();

export function setReducedMotion(value: boolean) {
  reduced = value;
  document.documentElement.dataset.motion = value ? 'reduced' : 'full';
  try { localStorage.setItem('portfolio-motion', value ? 'reduced' : 'full'); } catch {}
  listeners.forEach(listener => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export function useReducedMotion() {
  return useSyncExternalStore(subscribe, () => reduced);
}

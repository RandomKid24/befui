import * as React from 'react';

// What only a browser knows. Each has an answer for the server too, so the ready-made HTML and the first draw agree.
const never = () => () => {};

/** False in the ready-made HTML and on the first draw, true right after. */
export const useMounted = () => React.useSyncExternalStore(never, () => true, () => false);

export function useMedia(query: string) {
  return React.useSyncExternalStore((cb) => {
    const m = matchMedia(query);
    m.addEventListener('change', cb);
    return () => m.removeEventListener('change', cb);
  }, () => matchMedia(query).matches, () => false);
}

const watch = (cb: () => void) => {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  return () => mo.disconnect();
};
/** Whether the page is dark right now. */
export const useDark = () => React.useSyncExternalStore(watch, () => document.documentElement.classList.contains('dark'), () => false);

/** A choice kept in the browser and shared by everything that reads it. `first` is the choice until one is made. */
export function useStored<T extends string>(key: string, first: () => T, server: T) {
  const read = () => { try { return (localStorage.getItem(key) as T | null) ?? first(); } catch { return first(); } }; // storage can be blocked
  const value = React.useSyncExternalStore((cb) => { window.addEventListener(key, cb); return () => window.removeEventListener(key, cb); }, read, () => server);
  return [value, (v: T) => { try { localStorage.setItem(key, v); } catch { /* storage can be blocked */ } window.dispatchEvent(new Event(key)); }] as const;
}

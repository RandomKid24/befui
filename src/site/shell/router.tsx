import * as React from 'react';

/** Real addresses (`/components/button`) on the browser's own history. `npm run build` writes one HTML file for each, so any static host can serve them. */
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
const read = () => window.location.pathname.slice(base.length).replace(/\/+$/, '') || '/';
const MOVED = 'befui:moved';
const isPage = (pathname: string) => pathname.startsWith(`${base}/`) && !pathname.split('/').pop()!.includes('.'); // llms.txt and /r/button.md are files

/** `start` is the address a server is drawing; in a browser it is read from the location. */
export function useRoute(start = '/') {
  const [path, setPath] = React.useState(() => (typeof window === 'undefined' ? start : read()));
  // a transition keeps the page you are on until the next one has loaded, instead of flashing a placeholder
  const [pending, begin] = React.useTransition();
  const shown = React.useRef(path);
  React.useEffect(() => {
    const on = () => begin(() => setPath(read()));
    // plain links work too, wherever they come from: a breadcrumb, a card, a sentence
    const click = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a');
      if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
      if (a.origin !== location.origin || a.getAttribute('href')!.startsWith('#') || !isPage(a.pathname)) return;
      e.preventDefault();
      if (!a.closest('[data-stage]')) go(a.pathname.slice(base.length)); // a link inside a running demo leads nowhere
    };
    const keep = () => { if (shown.current === read()) history.replaceState({ y: scrollY }, ''); }; // not while the next page is on its way
    history.scrollRestoration = 'manual';
    window.addEventListener('popstate', on);
    window.addEventListener(MOVED, on);
    window.addEventListener('scrollend', keep, { passive: true });
    document.addEventListener('click', click);
    return () => { window.removeEventListener('popstate', on); window.removeEventListener(MOVED, on); window.removeEventListener('scrollend', keep); document.removeEventListener('click', click); };
  }, []);
  // scroll once the new page is on screen, not while the old one is still showing: to the top, or back to where you were
  React.useEffect(() => { shown.current = path; window.scrollTo({ top: (history.state as { y?: number } | null)?.y ?? 0 }); }, [path]);
  // the shell draws a thin bar from this while a slow page loads
  React.useEffect(() => { document.documentElement.toggleAttribute('data-routing', pending); }, [pending]);
  return path;
}

export const go = (to: string) => {
  document.documentElement.dataset.moved = ''; // from now on pages fade in; the first one was already there
  if (to !== read()) history.pushState(null, '', base + to);
  window.dispatchEvent(new Event(MOVED));
};

export function Link({ to, ...props }: Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & { to: string }) {
  return <a href={base + to} {...props} />;
}

'use client';

import * as React from 'react';
import { ChevronDownIcon } from '@/components/ui/icons';
import { useStretch } from '@/components/ui/motion-hooks';
import { cn } from '@/lib/utils';

export interface HorizonPage { id: string; label: string; icon?: React.ReactNode; /** One line under the name, such as "9 payments, ₹8.4L". */ about?: React.ReactNode }
export interface HorizonItem extends HorizonPage { /** Pages under this one. The bar unfolds to show them. */ pages?: readonly HorizonPage[] }

/** For buttons that stand on the bar. */
export const onBar = 'text-white outline-none transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white';

/**
 * A frame without a sidebar. The top of the page is one coloured scene from edge to edge, with the bar floating in it. The page slides up over the scene, and once
 * the scene is covered the bar closes around `figure`, so the one number that matters stays in view. Items with pages unfold the bar itself.
 * On a narrow screen the menu is an island at the bottom, in reach of a thumb. `--sky` sets the colour; text on it is white. Give it a height.
 */
export function HorizonShell({ brand, nav, value, onChange, scene, figure, actions, label = 'Main', children, className }: {
  brand: { mark: React.ReactNode; name: string };
  nav: readonly HorizonItem[];
  /** The page you are on, or a page under it. */
  value: string;
  onChange: (id: string) => void;
  /** The top of the page. Leave the first 5rem free for the bar. */
  scene: React.ReactNode;
  /** Takes the place of the name in the bar once the scene is covered. Keep it short. */
  figure?: React.ReactNode;
  actions?: React.ReactNode;
  label?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const root = React.useRef<HTMLDivElement>(null), list = React.useRef<HTMLUListElement>(null), scroller = React.useRef<HTMLDivElement>(null), sheet = React.useRef<HTMLDivElement>(null);
  const [covered, setCovered] = React.useState(false), [open, setOpen] = React.useState<string>(), id = React.useId();
  const on = nav.find((n) => n.id === value || n.pages?.some((p) => p.id === value)), shown = nav.find((n) => n.id === open)?.pages;
  const last = React.useRef(shown); // stays while the bar folds up again
  if (shown) last.current = shown;
  const { edge, style } = useStretch(list, (ul) => ul.querySelector<HTMLElement>('[data-on]'));
  React.useEffect(() => {
    if (!open) return;
    const page = root.current!.ownerDocument, press = (e: Event) => { if (!(e.target as Element).closest?.('[data-horizon-menu]')) setOpen(undefined); };
    const key = (e: KeyboardEvent) => { if (e.key !== 'Escape') return; list.current?.querySelector<HTMLElement>('[aria-expanded="true"]')?.focus(); setOpen(undefined); };
    page.addEventListener('pointerdown', press); page.addEventListener('keydown', key);
    return () => { page.removeEventListener('pointerdown', press); page.removeEventListener('keydown', key); };
  }, [open]);
  const go = (to: string) => { setOpen(undefined); onChange(to); };

  return (
    <div ref={root} className={cn('@container/horizon relative isolate overflow-hidden bg-[linear-gradient(var(--sky)_calc(100%-3rem),var(--background)_0)] text-start [--sky:color-mix(in_oklab,var(--primary)_92%,black)] dark:[--sky:color-mix(in_oklab,var(--primary)_66%,#050b1c)]', className)}>
      <div ref={scroller} onScroll={() => setCovered(scroller.current!.scrollTop > sheet.current!.offsetTop - 96)} className="h-full overflow-y-auto overscroll-contain">
        <div className="sticky top-0 text-white">{scene}</div>
        <main ref={sheet} className="@container/page relative rounded-t-[2rem] bg-background px-5 pb-28 pt-6 text-foreground @3xl/horizon:min-h-[calc(100%-5.5rem)] @3xl/horizon:px-8 @3xl/horizon:pb-10 @3xl/horizon:pt-8">{children}</main>
      </div>
      <header className={cn('absolute inset-x-3 top-3 z-20 flex h-14 items-center justify-between gap-3 rounded-full ps-4 pe-2 text-white transition-[background-color,box-shadow] duration-(--dur-base) @3xl/horizon:ps-5', covered && 'bg-(--sky) shadow-lg shadow-black/15')}>
        <div className="flex min-w-0 flex-1 items-center gap-2.5">{brand.mark}
          <span className="grid min-w-0 text-[15px] font-semibold tracking-tight [&>*]:col-start-1 [&>*]:row-start-1 [&>*]:truncate [&>*]:transition-[opacity,translate] [&>*]:duration-(--dur-base)"><span className={cn(covered && figure && '-translate-y-3 opacity-0 motion-reduce:translate-y-0')}>{brand.name}</span>{figure && <span aria-hidden={!covered} className={cn('tabular-nums', !covered && 'translate-y-3 opacity-0 motion-reduce:translate-y-0')}>{figure}</span>}</span>
        </div>
        <div className="flex shrink-0 items-center gap-1 @3xl/horizon:flex-1 @3xl/horizon:justify-end">{actions}</div>
      </header>
      {/* one island: in the middle of the bar, or at the bottom of a narrow screen */}
      <nav data-horizon-menu aria-label={label} className={cn('absolute bottom-3 start-1/2 z-30 flex w-max max-w-[calc(100%-1.5rem)] -translate-x-1/2 flex-col-reverse overflow-hidden rounded-[1.6rem] text-white shadow-lg shadow-black/20 transition-colors duration-(--dur-base) @3xl/horizon:bottom-auto @3xl/horizon:top-4 @3xl/horizon:flex-col rtl:translate-x-1/2', open ? 'bg-[color-mix(in_oklab,var(--sky)_70%,black)]' : 'bg-[color-mix(in_oklab,var(--sky)_82%,black)] @3xl/horizon:shadow-none')}>
        <ul ref={list} className="relative mx-auto flex p-1">
          {edge && <li aria-hidden className="absolute inset-y-1 rounded-full bg-white motion-reduce:!transition-none" style={style} />}
          {nav.map((n) => (
            <li key={n.id} data-on={n === on ? '' : undefined} className="relative">
              <button type="button" aria-current={n === on ? 'page' : undefined} aria-expanded={n.pages ? open === n.id : undefined} aria-controls={n.pages ? id : undefined} onClick={() => (n.pages ? setOpen(open === n.id ? undefined : n.id) : go(n.id))}
                className={cn('flex h-10 items-center gap-1.5 rounded-full px-4 text-[13px] font-medium outline-none transition-colors duration-(--dur-base) focus-visible:ring-2 focus-visible:ring-inset [&_svg]:size-4 [&_svg]:shrink-0', n === on ? 'text-[color-mix(in_oklab,var(--sky)_70%,black)] focus-visible:ring-(--sky)' : 'text-white hover:bg-white/10 focus-visible:ring-white')}>
                {n.icon && <span className="@3xl/horizon:hidden">{n.icon}</span>}{n.label}{n.pages && <ChevronDownIcon className={cn('-me-1 transition-transform duration-(--dur-base) @max-3xl/horizon:rotate-180', open === n.id && 'rotate-180 @max-3xl/horizon:rotate-0')} />}
              </button>
            </li>
          ))}
        </ul>
        <div id={id} inert={!shown} className={cn('grid transition-[grid-template-rows,opacity] duration-(--dur-medium) ease-(--ease-out) motion-reduce:transition-none', shown ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0')}>
          <div className={cn('min-h-0 overflow-hidden', !shown && 'w-0 min-w-full')}>
            <ul className="grid w-[min(30rem,calc(100cqw-1.5rem))] gap-1 p-2 @lg/horizon:grid-cols-2">{(shown ?? last.current ?? []).map((p) => (
              <li key={p.id}><button type="button" aria-current={p.id === value ? 'page' : undefined} onClick={() => go(p.id)} className={cn('flex w-full items-center gap-3 rounded-[1.1rem] p-2.5 text-start outline-none transition-colors hover:bg-white/12 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white [&_svg]:size-4', p.id === value && 'bg-white/12')}>{p.icon && <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/15">{p.icon}</span>}<span className="min-w-0"><span className="block truncate text-[13px] font-medium">{p.label}</span>{p.about && <span className="block truncate text-xs text-white/85">{p.about}</span>}</span></button></li>
            ))}</ul>
          </div>
        </div>
      </nav>
    </div>
  );
}

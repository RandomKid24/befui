'use client';

import * as React from 'react';
import { ChevronsLeftIcon } from '@/components/ui/icons';
import { useStretch } from '@/components/ui/motion-hooks';
import { cn } from '@/lib/utils';

export interface CutoutItem { id: string; label: string; icon: React.ReactNode; count?: number }

/** For buttons that stand on the frame, in the corner of the page or at the foot of the menu. */
export const onFrame = 'text-white/75 outline-none transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-white/70';

const inside = '[background:radial-gradient(circle_at_0_100%,transparent_calc(var(--r)-0.5px),var(--of)_var(--r))] rtl:-scale-x-100';
/**
 * Takes a bite out of the top corner of its parent and puts its children there. `of` is the colour behind the parent, `r` the size of the curves.
 * The parent needs `relative`. Good for one round button in the corner of a card.
 */
export function Cut({ children, of = 'var(--sheet, var(--background))', r = '1.25rem', className }: { children: React.ReactNode; of?: string; r?: string; className?: string }) {
  return (
    <div style={{ '--of': of, '--r': r } as React.CSSProperties} className={cn('absolute end-0 top-0 rounded-es-(--r) bg-(--of) pb-2 ps-2', className)}>
      <span aria-hidden className={cn('absolute -start-(--r) top-0 size-(--r)', inside)} />
      <span aria-hidden className={cn('absolute -bottom-(--r) end-0 size-(--r)', inside)} />
      {children}
    </div>
  );
}

/**
 * A page cut out of a dark frame. The menu item you are on is part of the page: it flows into it with round corners and slides along when you switch.
 * The top bar is no bar, it is the title of the page and one corner taken out for your buttons. On a narrow screen the menu becomes a bar under the page.
 * `--frame` and `--sheet` set the two colours. Give the parent a height, or pass `className="h-dvh"`.
 */
export function CutoutShell({ brand, nav, value, onChange, title, note, actions, foot, label = 'Main', children, className }: {
  /** A mark of about 2rem, and the name beside it. The name goes when the menu is folded. */
  brand: { mark: React.ReactNode; name: string };
  nav: readonly CutoutItem[];
  value: string;
  onChange: (id: string) => void;
  title: React.ReactNode;
  /** One line under the title. */
  note?: React.ReactNode;
  /** Goes into the corner. Use `onFrame` for the colours. */
  actions?: React.ReactNode;
  /** Under the menu, hidden when it is folded and on narrow screens. */
  foot?: React.ReactNode;
  /** Accessible name of the menu. */
  label?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const list = React.useRef<HTMLUListElement>(null), [folded, setFolded] = React.useState(false);
  const { edge } = useStretch(list, (ul) => ul.querySelector<HTMLElement>('[aria-current="page"]')?.parentElement, 'y');
  return (
    <div className={cn('@container/cut overflow-hidden bg-(--frame) text-start text-white [--frame:color-mix(in_oklab,var(--primary)_30%,#070b18)] [--sheet:var(--background)] dark:[--frame:color-mix(in_oklab,var(--primary)_20%,#070b18)]', className)}>
      <div className="flex h-full flex-col-reverse @3xl/cut:flex-row @3xl/cut:py-2.5 @3xl/cut:pe-2.5">
        <aside className={cn('flex shrink-0 flex-col transition-[width] duration-(--dur-base) ease-out', folded ? '@3xl/cut:w-20' : '@3xl/cut:w-60')}>
          <div className={cn('hidden h-16 shrink-0 items-center gap-3 px-6 @3xl/cut:flex', folded && 'justify-center px-0')}>{brand.mark}{!folded && <span className="truncate text-[17px] font-semibold tracking-tight">{brand.name}</span>}</div>
          <nav aria-label={label} className="min-h-0 flex-1 overflow-x-auto [scrollbar-width:none] @3xl/cut:overflow-y-auto @3xl/cut:ps-3">
            <ul ref={list} className="relative flex px-4 pb-2 @3xl/cut:flex-col @3xl/cut:gap-1 @3xl/cut:px-0 @3xl/cut:py-6">
              {edge && (
                <li aria-hidden style={{ left: edge.left, right: edge.right, top: edge.top, bottom: edge.bottom }} className="absolute rounded-b-2xl bg-(--sheet) transition-[top,bottom,left,right] duration-(--dur-medium) ease-(--ease-out) [--r:1.1rem] motion-reduce:transition-none @3xl/cut:rounded-none @3xl/cut:rounded-s-2xl">
                  {/* the four inner curves: two beside it on a narrow screen, two above and below it otherwise */}
                  <span className="absolute -left-(--r) top-0 size-(--r) [background:radial-gradient(circle_at_0_100%,transparent_calc(var(--r)-0.5px),var(--sheet)_var(--r))] @3xl/cut:hidden" />
                  <span className="absolute -right-(--r) top-0 size-(--r) [background:radial-gradient(circle_at_100%_100%,transparent_calc(var(--r)-0.5px),var(--sheet)_var(--r))] @3xl/cut:hidden" />
                  <span className="absolute -top-(--r) end-0 hidden size-(--r) [background:radial-gradient(circle_at_0_0,transparent_calc(var(--r)-0.5px),var(--sheet)_var(--r))] rtl:-scale-x-100 @3xl/cut:block" />
                  <span className="absolute -bottom-(--r) end-0 hidden size-(--r) [background:radial-gradient(circle_at_0_100%,transparent_calc(var(--r)-0.5px),var(--sheet)_var(--r))] rtl:-scale-x-100 @3xl/cut:block" />
                </li>
              )}
              {nav.map((n) => {
                const on = n.id === value;
                return (
                  <li key={n.id} className="relative min-w-16 flex-1">
                    <button type="button" aria-current={on ? 'page' : undefined} title={folded ? n.label : undefined} onClick={() => onChange(n.id)}
                      className={cn('group relative flex w-full flex-col items-center gap-1 rounded-2xl px-2 pb-2 pt-2.5 text-[11px] font-medium outline-none transition-colors duration-(--dur-base) focus-visible:ring-2 focus-visible:ring-inset [&_svg]:size-5 [&_svg]:shrink-0 @3xl/cut:h-11 @3xl/cut:flex-row @3xl/cut:gap-3 @3xl/cut:rounded-e-none @3xl/cut:px-4 @3xl/cut:py-0 @3xl/cut:text-sm @3xl/cut:[&_svg]:size-[1.125rem]', folded && '@3xl/cut:justify-center @3xl/cut:px-0', on ? 'text-foreground focus-visible:ring-ring [&_svg]:text-primary' : 'text-white/75 hover:text-white focus-visible:ring-white/70')}>
                      {n.icon}<span className={cn('truncate', folded && '@3xl/cut:sr-only')}>{n.label}</span>
                      {!!n.count && <span className={cn('absolute start-1/2 top-1.5 ms-1.5 min-w-4 rounded-full px-1 text-center text-[10px] font-semibold leading-4 tabular-nums @3xl/cut:static @3xl/cut:ms-auto @3xl/cut:me-1 @3xl/cut:px-1.5 @3xl/cut:text-[11px] @3xl/cut:leading-5', folded && '@3xl/cut:absolute @3xl/cut:start-1/2 @3xl/cut:top-1', on ? 'bg-primary text-primary-foreground' : 'bg-white/15 text-white')}>{n.count}</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="hidden px-4 pb-2 pe-6 @3xl/cut:block">
            {!folded && foot}
            <button type="button" aria-expanded={!folded} aria-label={folded ? 'Unfold the menu' : 'Fold the menu'} onClick={() => setFolded(!folded)} className={cn('mt-3 grid size-9 place-items-center rounded-xl', onFrame, folded && 'mx-auto')}><ChevronsLeftIcon className={cn('size-4 transition-transform rtl:rotate-180', folded && 'rotate-180 rtl:rotate-0')} /></button>
          </div>
        </aside>
        <div className="@container/page relative flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-b-[1.75rem] bg-(--sheet) text-foreground @3xl/cut:rounded-[1.75rem]">
          <header className="relative z-10 flex shrink-0 items-start justify-between gap-6">
            <div className="min-w-0 flex-1 px-5 pb-3 pt-5 @3xl/page:px-7 @3xl/page:pt-6"><h1 className="truncate text-xl font-semibold tracking-tight @3xl/page:text-[1.7rem] @3xl/page:leading-8">{title}</h1>{note && <p className="mt-0.5 text-[13px] text-muted-foreground">{note}</p>}</div>
            {actions && <Cut of="var(--frame)" r="1.5rem" className="relative shrink-0 pb-2.5 pe-2 ps-3 pt-2 @3xl/cut:pe-0 @3xl/cut:pt-0"><div className="flex items-center gap-1 text-white">{actions}</div></Cut>}
          </header>
          <main className="min-h-0 flex-1 overflow-y-auto px-5 pb-6 pt-2 @3xl/page:px-7">{children}</main>
        </div>
      </div>
    </div>
  );
}

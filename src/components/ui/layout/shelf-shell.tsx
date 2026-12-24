'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ShelfPage { id: string; label: string; /** The one number of this page. It stays in view while the page is closed, so keep it short. */ figure?: React.ReactNode; /** One line under the title. */ note?: React.ReactNode; /** Beside the title. */ actions?: React.ReactNode; body: React.ReactNode }

/** From dark to light, all from the brand colour. A sixth page starts again. */
const TONES = [
  'bg-[color-mix(in_oklab,var(--primary)_28%,#070b18)] text-white',
  'bg-[color-mix(in_oklab,var(--primary)_60%,#070b18)] text-white',
  'bg-[color-mix(in_oklab,var(--primary)_92%,black)] text-white dark:bg-[color-mix(in_oklab,var(--primary)_78%,black)]',
  'bg-[color-mix(in_oklab,var(--primary)_38%,var(--background))] text-foreground',
  'bg-[color-mix(in_oklab,var(--primary)_17%,var(--background))] text-foreground',
];

/**
 * Pages stand side by side like books on a shelf. The closed ones show their name and their number on the spine; press one and it opens where it stands.
 * There is no sidebar: the closed pages are the menu, on both sides of the open one. On a narrow screen they lie on top of each other.
 * Three to six pages. Give it a height.
 */
export function ShelfShell({ brand, pages, value, onChange, actions, className }: {
  brand: React.ReactNode;
  pages: readonly ShelfPage[];
  value: string;
  onChange: (id: string) => void;
  actions?: React.ReactNode;
  className?: string;
}) {
  const root = React.useRef<HTMLDivElement>(null), pressed = React.useRef(false), id = React.useId();
  // the spine that was pressed is gone once it is open, so the page takes the focus
  React.useEffect(() => { if (pressed.current) root.current?.querySelector<HTMLElement>('[data-open] h1')?.focus({ preventScroll: true }); pressed.current = false; }, [value]);
  return (
    <div ref={root} className={cn('@container/shelf flex flex-col overflow-hidden border bg-background text-start text-foreground', className)}>
      <header className="flex h-16 shrink-0 items-center justify-between gap-4 pe-4 ps-5 @3xl/shelf:ps-7">{brand}<div className="flex items-center gap-1.5">{actions}</div></header>
      <div className="flex min-h-0 flex-1 flex-col @3xl/shelf:flex-row" style={{ '--n': pages.length } as React.CSSProperties}>
        {pages.map((p, i) => {
          const on = p.id === value;
          return (
            <section key={p.id} data-open={on ? '' : undefined} aria-label={p.label} style={{ zIndex: i }}
              className={cn('relative min-h-0 min-w-0 shrink-0 basis-[4.75rem] overflow-hidden rounded-t-[1.75rem] transition-[flex-grow,background-color] duration-(--dur-slow,500ms) ease-(--ease-out) not-first:-mt-6 motion-reduce:transition-none @3xl/shelf:basis-24 @3xl/shelf:rounded-e-none @3xl/shelf:rounded-s-[1.75rem] @3xl/shelf:not-first:-ms-6 @3xl/shelf:not-first:mt-0', on ? 'grow bg-background text-foreground' : cn('grow-0', TONES[i % TONES.length]))}>
              <button type="button" aria-expanded={on} aria-controls={`${id}-${p.id}`} inert={on} onClick={() => { pressed.current = true; onChange(p.id); }}
                className={cn('group absolute inset-0 flex items-start justify-between gap-3 px-5 pt-3.5 text-start outline-none transition-opacity duration-(--dur-base) focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-current @3xl/shelf:flex-col @3xl/shelf:items-center @3xl/shelf:px-0 @3xl/shelf:pb-7 @3xl/shelf:pt-6', i < pages.length - 1 && '@3xl/shelf:pe-6', on && 'opacity-0')}>
                <span className="order-2 text-lg font-semibold tabular-nums tracking-tight @3xl/shelf:order-1 @3xl/shelf:text-base">{p.figure}</span>
                <span className="order-1 text-lg font-semibold tracking-tight transition-transform duration-(--dur-base) @3xl/shelf:order-2 @3xl/shelf:rotate-180 @3xl/shelf:text-[1.7rem] @3xl/shelf:leading-none @3xl/shelf:[writing-mode:vertical-rl] @3xl/shelf:group-hover:-translate-y-1.5">{p.label}</span>
              </button>
              {/* as wide as it will be when open, so nothing inside moves while the page opens */}
              <div id={`${id}-${p.id}`} inert={!on} className={cn('@container/page absolute inset-y-0 start-0 w-[100cqw] overflow-y-auto rounded-t-[1.75rem] bg-background text-foreground transition-opacity duration-(--dur-medium) @3xl/shelf:w-[calc(100cqw-(var(--n)-1)*4.5rem)] @3xl/shelf:rounded-e-none @3xl/shelf:rounded-s-[1.75rem]', !on && 'opacity-0')}>
                <div className="flex min-h-full flex-col px-5 pb-12 pt-5 @3xl/shelf:ps-9 @3xl/shelf:pe-15 @3xl/shelf:pb-9 @3xl/shelf:pt-7">
                  <div className="flex flex-wrap items-start justify-between gap-4"><div><h1 tabIndex={-1} className="text-2xl font-semibold tracking-tight outline-none @2xl/page:text-[2rem] @2xl/page:leading-10">{p.label}</h1>{p.note && <p className="mt-0.5 text-[13px] text-muted-foreground">{p.note}</p>}</div>{p.actions}</div>
                  <div className="mt-6 grid flex-1 grid-cols-1">{p.body}</div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface DialItem { id: string; label: string; /** Stands behind the label, and sets how long the line on the rim is. */ count?: number }

/** Radius of the wheel and how far its middle lies outside the frame, in rem. */
const R = 25, OUT = 4;
/** How far something must stand in to follow the wheel, in rem. `dy` is its distance from the middle of the page, up or down. */
export const besideDial = (dy: number) => Math.sqrt(Math.max(0, R * R - dy * dy)) - OUT;

/**
 * The menu is one big wheel, cut off by the edge of the frame. It turns until the page you picked stands in the blue window: press a name, drag the wheel, or use the arrow keys.
 * On a narrow screen the wheel comes up from the bottom. Three to nine items with short names. Place rows with `besideDial` and they follow its curve.
 */
export function DialShell({ brand, items, value, onChange, actions, label = 'Menu', children, className }: {
  brand: React.ReactNode;
  items: readonly DialItem[];
  value: string;
  onChange: (id: string) => void;
  actions?: React.ReactNode;
  label?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const n = items.length, rounds = Math.max(1, Math.round(18 / n)), slots = n * rounds, step = 360 / slots, most = Math.max(1, ...items.map((i) => i.count ?? 0));
  const mod = (a: number, b: number) => ((a % b) + b) % b, index = Math.max(0, items.findIndex((i) => i.id === value)), current = items[index];
  // `at` keeps counting past a full turn, so the wheel always takes the short way round
  const [at, setAt] = React.useState(index), short = mod(index - at + Math.floor(n / 2), n) - Math.floor(n / 2);
  if (short !== 0) setAt(at + short);
  const wheel = React.useRef<HTMLDivElement>(null), rotor = React.useRef<HTMLUListElement>(null), drag = React.useRef<{ from: number; by: number; on: boolean } | null>(null), dragged = React.useRef(false);
  const go = (to: number) => { if (to === at) return; setAt(to); onChange(items[mod(to, n)]!.id); };
  const angle = (e: React.PointerEvent) => { const b = wheel.current!.getBoundingClientRect(); return (Math.atan2(e.clientY - b.top - b.height / 2, e.clientX - b.left - b.width / 2) * 180) / Math.PI; };
  const drop = () => {
    const d = drag.current; drag.current = null;
    rotor.current?.style.removeProperty('--by'); rotor.current?.removeAttribute('data-drag');
    if (d?.on) go(at - Math.round((d.by * (getComputedStyle(wheel.current!).direction === 'rtl' ? -1 : 1)) / step));
  };
  return (
    <div className={cn('@container/dial flex flex-col overflow-hidden border bg-background text-start text-foreground', className)}>
      <header className="relative z-10 flex h-16 shrink-0 items-center justify-between gap-4 pe-4 ps-5 @3xl/dial:h-18 @3xl/dial:pe-6 @3xl/dial:ps-7">{brand}<div className="flex items-center gap-1.5">{actions}</div></header>
      <div className="relative flex min-h-0 flex-1 flex-col-reverse overflow-clip @3xl/dial:block">
        <nav aria-label={label} className="relative h-36 shrink-0 @3xl/dial:static @3xl/dial:h-auto"
          onKeyDown={(e) => { const by = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!by) return; e.preventDefault(); go(at + by); requestAnimationFrame(() => rotor.current?.querySelector<HTMLElement>('[aria-current]')?.focus({ preventScroll: true })); }}>
          <div ref={wheel} style={{ '--step': `${step}deg`, '--size': `${R * 2}rem`, '--start': `${-R - OUT}rem` } as React.CSSProperties}
            onPointerDown={(e) => { dragged.current = false; if (e.button === 0) drag.current = { from: angle(e), by: 0, on: false }; }}
            onPointerMove={(e) => {
              const d = drag.current; if (!d) return;
              d.by = mod(angle(e) - d.from + 180, 360) - 180;
              if (!d.on && Math.abs(d.by) > 2) { d.on = dragged.current = true; e.currentTarget.setPointerCapture(e.pointerId); rotor.current!.dataset.drag = ''; }
              if (d.on) rotor.current!.style.setProperty('--by', `${d.by}deg`);
            }}
            onPointerUp={drop} onPointerCancel={drop} onPointerLeave={() => { if (!drag.current?.on) drag.current = null; }}
            onClickCapture={(e) => { if (dragged.current) { e.preventDefault(); e.stopPropagation(); } }}
            className="absolute z-10 start-[calc(50%-var(--wide)/2)] top-0 size-(--wide) [--wide:max(34rem,108cqw)] cursor-grab touch-none select-none rounded-full bg-[color-mix(in_oklab,var(--primary)_26%,#070b18)] text-white [--lit:color-mix(in_oklab,var(--primary)_92%,black)] [--d:1] dark:[--lit:color-mix(in_oklab,var(--primary)_78%,black)] active:cursor-grabbing rtl:[--d:-1] @3xl/dial:start-(--start) @3xl/dial:top-1/2 @3xl/dial:size-(--size) @3xl/dial:-translate-y-1/2">
            <span aria-hidden className="absolute inset-0 rounded-full bg-[conic-gradient(from_calc(var(--step)/-2),var(--lit)_var(--step),transparent_0)] @3xl/dial:rotate-90 @3xl/dial:rtl:-rotate-90" />
            <ul ref={rotor} style={{ rotate: `calc(var(--d) * ${-at * step}deg + var(--by, 0deg))` }} className="absolute inset-0 transition-[rotate] duration-(--dur-slow) ease-(--ease-out) data-drag:transition-none motion-reduce:transition-none">
              {Array.from({ length: slots }, (_, s) => {
                // the wheel repeats its items all the way round; only the set around the window is read out and reached with Tab
                const item = items[s % n]!, away = mod(s - at + slots / 2, slots) - slots / 2, real = away >= -Math.floor(n / 2) && away < Math.ceil(n / 2), on = Math.abs(away) < 0.01;
                return (
                  <li key={s} aria-hidden={!real || undefined} style={{ rotate: `calc(var(--d) * ${s * step}deg)` }} className="pointer-events-none absolute inset-0">
                    <button type="button" tabIndex={real ? undefined : -1} aria-current={on && real ? 'page' : undefined} onClick={() => go(at + away)}
                      className={cn('pointer-events-auto absolute inset-x-0 top-3.5 mx-auto flex w-fit cursor-pointer flex-col items-center gap-0.5 whitespace-nowrap rounded-xl px-1.5 py-1 text-[13px] font-medium outline-none transition-[font-size] duration-(--dur-medium) focus-visible:ring-2 focus-visible:ring-white @3xl/dial:inset-x-auto @3xl/dial:end-9 @3xl/dial:top-1/2 @3xl/dial:mx-0 @3xl/dial:w-46 @3xl/dial:-translate-y-1/2 @3xl/dial:flex-row @3xl/dial:items-baseline @3xl/dial:justify-between @3xl/dial:gap-3 @3xl/dial:tracking-tight', on ? 'font-semibold @3xl/dial:text-[2rem]' : '@3xl/dial:text-xl')}>
                      <span className="order-2 @3xl/dial:order-1">{item.label}</span>{item.count != null && <span className={cn('order-1 text-lg font-semibold tabular-nums @3xl/dial:order-2 @3xl/dial:text-base', on && '@3xl/dial:sr-only')}>{item.count}</span>}
                    </button>
                  </li>
                );
              })}
              <li aria-hidden className="pointer-events-none absolute inset-0"><svg viewBox="0 0 100 100" className="size-full -rotate-90 rtl:rotate-90 rtl:-scale-x-100 @3xl/dial:rotate-0 @3xl/dial:rtl:rotate-0">
                {Array.from({ length: slots }, (_, s) => { const len = ((items[s % n]!.count ?? 0) / most) * step * 0.86; return len > 0 && <circle key={s} cx="50" cy="50" r="48.9" fill="none" stroke="currentColor" strokeWidth="0.7" strokeLinecap="round" pathLength={360} strokeDasharray={`${len} ${360 - len}`} strokeDashoffset={len / 2 - s * step} />; })}
              </svg></li>
            </ul>
            <span aria-hidden className="absolute inset-[28%] grid place-items-center rounded-full bg-background text-foreground">{current?.count != null && <span className={cn('absolute end-[9%] hidden font-semibold tracking-[-0.05em] @3xl/dial:block', current.count > 99 ? 'text-4xl' : 'text-6xl')}>{current.count}</span>}</span>
          </div>
        </nav>
        <div className="@container/page relative min-h-0 flex-1 overflow-y-auto @3xl/dial:h-full">{children}</div>
      </div>
    </div>
  );
}

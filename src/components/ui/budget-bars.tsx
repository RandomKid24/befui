'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { useChartIn } from './charts';
import { CountText } from './number-ticker';

export interface BudgetItem {
  label: string;
  spent: number;
  budget: number;
}

const rupees = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;
const ease = 'cubic-bezier(0.22,1,0.36,1)';
const tones = { ok: 'bg-primary', warn: 'bg-warning', over: 'bg-destructive' } as const;
const words = { ok: 'text-foreground', warn: 'text-warning', over: 'text-destructive' } as const;

/**
 * Spent against budget, one bar per line. The bar fills once it scrolls into view, one row after another, and the spent amount counts up with it.
 * Blue is under `warnAt` (80%) of the budget, amber is close, red went over: the part up to the budget is solid, the part past it is hatched and
 * moves, and a tick marks where the budget was. Far over budget (8909%) the tick is kept between 10% and 80% of the bar so both parts stay readable;
 * the words beside the bar always say the real number. Hover or focus a row to name the budget under the tick.
 */
export function BudgetBars({ items, format = rupees, warnAt = 0.8, className }: { items: BudgetItem[]; format?: (n: number) => string; warnAt?: number; className?: string }) {
  const [ref, on] = useChartIn<HTMLUListElement>();
  return (
    <ul ref={ref} className={cn('flex w-full flex-col gap-6', className)}>
      {items.map((it, i) => {
        const ratio = it.budget > 0 ? it.spent / it.budget : it.spent > 0 ? Infinity : 0;
        const over = ratio > 1;
        const tone = over ? 'over' : ratio >= warnAt ? 'warn' : 'ok';
        const pct = Number.isFinite(ratio) ? Math.round(over ? (ratio - 1) * 100 : ratio * 100) : 100;
        const tick = over ? Math.min(0.8, Math.max(0.1, 1 / ratio)) : 1;
        const delay = i * 90;
        return (
          <li
            key={it.label}
            tabIndex={0}
            aria-label={`${it.label}: ${format(it.spent)} of ${format(it.budget)}, ${over ? `${pct}% over budget` : `${pct}% used`}`}
            className="group rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
            style={{ opacity: on ? 1 : 0, transform: on ? 'none' : 'translateY(8px)', transition: `opacity 500ms ${ease} ${delay}ms, transform 500ms ${ease} ${delay}ms` }}
          >
            <div aria-hidden className="flex items-baseline justify-between gap-4 text-sm">
              <span className="min-w-0 truncate font-medium">{it.label}</span>
              <span className="shrink-0 text-muted-foreground tabular-nums">
                {on ? <CountText>{format(it.spent)}</CountText> : format(0)} of {format(it.budget)} · <span className={cn('font-semibold', words[tone])}>{pct}% {over ? 'over budget' : 'used'}</span>
              </span>
            </div>
            <div aria-hidden className="relative mt-2.5 h-2.5 rounded-full bg-foreground/[0.06]">
              <div className="absolute inset-0 overflow-hidden rounded-full">
                <span
                  className={cn('absolute inset-y-0 left-0 origin-left overflow-hidden rounded-full', tones[tone])}
                  style={{ width: `${(over ? tick : Math.min(1, ratio)) * 100}%`, transform: on ? 'scaleX(1)' : 'scaleX(0)', transition: `transform 900ms ${ease} ${delay}ms` }}
                >
                  {on && <span className="absolute inset-0 animate-sheen" style={{ animationDelay: `${delay + 800}ms`, background: 'linear-gradient(100deg, transparent 30%, rgba(255,255,255,0.45) 50%, transparent 70%)' }} />}
                </span>
                {over && (
                  <span
                    className="absolute inset-y-0 right-0 origin-left animate-stripes bg-destructive"
                    style={{
                      left: `${tick * 100}%`,
                      backgroundImage: 'repeating-linear-gradient(135deg, color-mix(in srgb, var(--background) 50%, transparent) 0 2px, transparent 2px 7px)',
                      transform: on ? 'scaleX(1)' : 'scaleX(0)',
                      transition: `transform 700ms ${ease} ${delay + 650}ms`,
                    }}
                  />
                )}
              </div>
              {over && (
                <>
                  <span className="absolute -top-1 -bottom-1 w-0.5 -translate-x-1/2 rounded-full bg-foreground" style={{ left: `${tick * 100}%`, transform: `translateX(-50%) scaleY(${on ? 1 : 0})`, transition: `transform 400ms ${ease} ${delay + 600}ms` }} />
                  <span className="pointer-events-none absolute top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-foreground px-2 py-1 text-[11px] font-semibold text-background tabular-nums opacity-0 shadow-md transition-opacity duration-(--dur-fast) group-hover:opacity-100 group-focus-visible:opacity-100" style={{ left: `${tick * 100}%` }}>
                    Budget {format(it.budget)}
                  </span>
                </>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { useChartIn } from '@/components/ui/charts';
import { CountText } from '@/components/ui/number-ticker';

export interface BudgetItem {
  label: string;
  spent: number;
  budget: number;
}

const rupees = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;
const ease = 'cubic-bezier(0.22,1,0.36,1)';
const bar = { ok: 'bg-primary', warn: 'bg-warning', over: 'bg-destructive' } as const;
const pill = { ok: 'bg-primary/10 text-primary', warn: 'bg-warning/15 text-warning', over: 'bg-destructive/10 text-destructive' } as const;

/**
 * Spent against budget, one bar per line. The end of the track is the budget: the bar is blue while you are under, amber from `warnAt` (80%) of the
 * budget, and full red once you are over. A pill on the right says it in words (2% used, Close, 53% over), and under the bar the spent amount counts up
 * beside what is left or how much went over. Rows arrive one after another and each bar grows when it scrolls into view.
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
        const delay = i * 90;
        const status = over ? `${pct}% over` : tone === 'warn' ? `Close · ${pct}% used` : `${pct}% used`;
        return (
          <li
            key={it.label}
            tabIndex={0}
            aria-label={`${it.label}: ${format(it.spent)} of ${format(it.budget)}, ${over ? `${pct}% over budget` : `${pct}% used`}`}
            className="rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
            style={{ opacity: on ? 1 : 0, transform: on ? 'none' : 'translateY(8px)', transition: `opacity 500ms ${ease} ${delay}ms, transform 500ms ${ease} ${delay}ms` }}
          >
            <div aria-hidden className="flex items-center justify-between gap-3">
              <span className="min-w-0 truncate text-sm font-medium">{it.label}</span>
              <span className={cn('shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold tabular-nums', pill[tone])} style={{ transform: on ? 'scale(1)' : 'scale(0.6)', opacity: on ? 1 : 0, transition: `transform 500ms var(--ease-spring) ${delay + 500}ms, opacity 300ms ${ease} ${delay + 500}ms` }}>
                {status}
              </span>
            </div>
            <div aria-hidden className="mt-2 h-2.5 overflow-hidden rounded-full bg-foreground/[0.07]">
              <span className={cn('block h-full origin-left rounded-full', bar[tone])} style={{ width: `${Math.min(1, ratio) * 100}%`, transform: on ? 'scaleX(1)' : 'scaleX(0)', transition: `transform 900ms ${ease} ${delay}ms` }} />
            </div>
            <div aria-hidden className="mt-1.5 flex items-baseline justify-between gap-3 text-xs text-muted-foreground tabular-nums">
              <span>
                <b className="text-sm font-semibold text-foreground">{on ? <CountText>{format(it.spent)}</CountText> : format(0)}</b> spent of {format(it.budget)}
              </span>
              <span className={cn('font-medium', over && 'text-destructive')}>{over ? `${format(it.spent - it.budget)} over` : `${format(it.budget - it.spent)} left`}</span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

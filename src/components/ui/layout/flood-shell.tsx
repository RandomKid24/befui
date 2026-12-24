'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

/** The blue of the flood. White text on it stays readable in both themes. */
const WET = 'bg-[color-mix(in_oklab,var(--primary)_92%,black)] text-white dark:bg-[color-mix(in_oklab,var(--primary)_78%,black)]';

/**
 * A surface that fills with colour from the start side up to `value` (0 to 1). What is on it changes colour exactly at the edge, even in the middle of a letter.
 * The children are drawn twice, once dry and once under water, so give them no buttons, fields or ids, and let them take the text colour they stand on.
 */
export function Flood({ value, under, children, className, wet = WET }: { value: number; /** Drawn on the colour, behind the text. */ under?: React.ReactNode; children: React.ReactNode; className?: string; wet?: string }) {
  const full = Math.min(1, Math.max(0, value));
  return (
    <div className={cn('relative overflow-hidden', className)}>
      {children}
      <div aria-hidden inert style={{ '--dry': `${(1 - full) * 100}%` } as React.CSSProperties} className={cn('pointer-events-none absolute inset-0 transition-[clip-path] duration-(--dur-long) ease-(--ease-out) [clip-path:inset(0_var(--dry)_0_0)] motion-reduce:transition-none rtl:[clip-path:inset(0_0_0_var(--dry))]', wet)}>
        {under}<div className="relative size-full">{children}</div>
      </div>
    </div>
  );
}

/** The whole page is the progress bar. Give it a height. Your bar floats at the top, your controls stand in the dock at the bottom, and the flood runs behind both. */
export function FloodShell({ value, under, brand, actions, dock, children, className, ...rest }: Omit<React.ComponentProps<'div'>, 'children'> & {
  value: number;
  under?: React.ReactNode;
  brand: React.ReactNode;
  actions?: React.ReactNode;
  dock?: React.ReactNode;
  /** Drawn twice, see Flood. */
  children: React.ReactNode;
}) {
  return (
    <div className={cn('relative isolate [container:flood/size] flex flex-col overflow-hidden border bg-background text-start text-foreground', className)} {...rest}>
      <div className="absolute inset-0 -z-10 grid"><Flood value={value} under={under}>{children}</Flood></div>
      <header className="flex shrink-0 items-center justify-between gap-3 p-3 @3xl/flood:p-5"><div className="flex h-12 items-center rounded-full bg-background px-4 text-foreground shadow-sm">{brand}</div>{actions && <div className="flex h-12 items-center gap-1 rounded-full bg-background px-1 text-foreground shadow-sm">{actions}</div>}</header>
      {dock && <div className="mt-auto p-3 @3xl/flood:p-5">{dock}</div>}
    </div>
  );
}

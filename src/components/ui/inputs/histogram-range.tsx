'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { RangeSlider } from '@/components/ui/range-slider';

/**
 * A range filter that shows what it will hide: bars of how many items sit at each value, a two-handle slider under them and two boxes for exact numbers.
 * Pass the raw numbers in `data`; the bars and the live count are worked out from them.
 */
export function HistogramRange({ data, value, onValueChange, min, max, step = 1, bins = 28, label, noun = 'items', format = String, className }: {
  /** One number per item, such as the price of every result. */
  data: number[];
  value: [number, number];
  onValueChange: (v: [number, number]) => void;
  /** Ends of the scale. Default to the smallest and largest number in `data`. */
  min?: number;
  max?: number;
  step?: number;
  bins?: number;
  /** What is being filtered, such as "Price per night". */
  label: string;
  /** What is being counted, such as "stays". */
  noun?: string;
  format?: (v: number) => string;
  className?: string;
}) {
  const lo = min ?? Math.min(...data);
  const hi = Math.max(max ?? Math.max(...data), lo + step);
  const bars = React.useMemo(() => {
    const n = Array<number>(bins).fill(0);
    for (const d of data) if (d >= lo && d <= hi) n[Math.min(bins - 1, Math.floor(((d - lo) / (hi - lo)) * bins))]! += 1;
    return n;
  }, [data, bins, lo, hi]);
  const top = Math.max(1, ...bars);
  const inside = data.filter((d) => d >= value[0] && d <= value[1]).length;
  const pct = (v: number) => ((v - lo) / (hi - lo)) * 100;
  const chart = (tone: string) => bars.map((n, i) => <span key={i} className={cn('min-w-0 flex-1 rounded-t-[2px]', tone)} style={{ height: n ? `max(2px, ${(n / top) * 100}%)` : 0 }} />);

  return (
    <div role="group" aria-label={label} className={cn('grid w-full gap-3', className)}>
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <span className="font-medium">{label}</span>
        <span className="tabular-nums text-muted-foreground" aria-live="polite">{inside.toLocaleString()} of {data.length.toLocaleString()} {noun}</span>
      </div>
      <div dir="ltr">
        {/* the same bars twice: quiet ones for everything, and solid ones cut to the chosen range, so the edge can fall inside a bar */}
        <div aria-hidden className="relative h-20">
          <div className="absolute inset-0 flex items-end gap-[2px]">{chart('bg-foreground/15')}</div>
          <div className="absolute inset-0 flex items-end gap-[2px]" style={{ clipPath: `inset(0 ${100 - pct(value[1])}% 0 ${pct(value[0])}%)` }}>{chart('bg-primary')}</div>
        </div>
        <RangeSlider value={value} onValueChange={onValueChange} min={lo} max={hi} step={step} format={format} className="-mt-7 [&>:last-child]:hidden" />
      </div>
      <div className="mt-1 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
        <Exact name={`${label}, from`} value={value[0]} onCommit={(v) => onValueChange([Math.min(Math.max(lo, v), value[1]), value[1]])} />
        <span className="text-xs text-muted-foreground">to</span>
        <Exact name={`${label}, to`} value={value[1]} onCommit={(v) => onValueChange([value[0], Math.max(Math.min(hi, v), value[0])])} />
      </div>
    </div>
  );
}

/** A number box that only reports when you finish (Enter or leaving it), so half-typed numbers do not move the slider. */
function Exact({ name, value, onCommit }: { name: string; value: number; onCommit: (v: number) => void }) {
  const [text, setText] = React.useState<string>();
  const done = () => {
    if (text !== undefined && text.trim() !== '' && Number.isFinite(Number(text))) onCommit(Number(text));
    setText(undefined);
  };
  return <Input inputMode="decimal" aria-label={name} value={text ?? String(value)} onChange={(e) => setText(e.target.value)} onBlur={done} onKeyDown={(e) => { if (e.key === 'Enter') done(); if (e.key === 'Escape') setText(undefined); }} className="tabular-nums" />;
}

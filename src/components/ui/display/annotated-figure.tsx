'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface FigurePoint {
  id: string;
  /** Where the part is on the figure, in the figure's own units. */
  x: number;
  y: number;
  label: string;
  /** Second line, such as a reading. */
  note?: React.ReactNode;
  tone?: 'default' | 'success' | 'warning' | 'destructive';
  /** The word behind the colour, such as "Too hot". Shown with the label, so colour is never the only sign. */
  state?: string;
  /** Which side the label sits on. Defaults to the nearer edge. */
  side?: 'left' | 'right';
}

const TEXT = { default: 'text-muted-foreground', success: 'text-success', warning: 'text-warning', destructive: 'text-destructive' };
const DOT = { default: 'bg-foreground', success: 'bg-success', warning: 'bg-warning', destructive: 'bg-destructive' };

/** Slides labels apart until none overlap, keeping their order and staying inside `height`. Returns the centre of each. */
export function spread(ys: number[], gap: number, height: number): number[] {
  const order = ys.map((y, i) => ({ y, i })).sort((a, b) => a.y - b.y);
  const out = order.map((o) => o.y);
  const half = gap / 2;
  for (let k = 0; k < out.length; k++) out[k] = Math.max(out[k]!, k ? out[k - 1]! + gap : half);
  for (let k = out.length - 1; k >= 0; k--) out[k] = Math.min(out[k]!, k === out.length - 1 ? Math.max(height - half, half) : out[k + 1]! - gap);
  const back = Array<number>(ys.length);
  order.forEach((o, k) => (back[o.i] = out[k]!));
  return back;
}

/**
 * A drawing or photo with its parts named: labels stand in columns beside it, joined by thin lines, and never overlap.
 * Labels are buttons, so the figure doubles as navigation. In a narrow space the lines go away: numbered pins on the figure, the same numbers in a list below.
 */
export function AnnotatedFigure({ children, width, height, points, value, onValueChange, label, column = 176, className }: {
  /** An `<svg>`, `<img>` or anything that fills its box. */
  children: React.ReactNode;
  /** The figure's own size: the units `x` and `y` are given in. */
  width: number;
  height: number;
  points: FigurePoint[];
  value?: string;
  onValueChange?: (id: string) => void;
  label: string;
  /** Width of a label column in px. */
  column?: number;
  className?: string;
}) {
  const root = React.useRef<HTMLDivElement>(null);
  const [w, setW] = React.useState(0);
  React.useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const fit = () => setW(el.clientWidth);
    fit();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const wide = w >= column * 2 + 320;
  const GAP = 52;
  const sideOf = (p: FigurePoint) => p.side ?? (p.x < width / 2 ? 'left' : 'right');
  const scale = wide ? (w - column * 2) / width : w / width;
  const tall = Math.max(height * scale, wide ? GAP * Math.max(...(['left', 'right'] as const).map((s) => points.filter((p) => sideOf(p) === s).length)) : 0);
  const top = (tall - height * scale) / 2;
  const at = new Map<string, number>();
  if (wide) for (const s of ['left', 'right'] as const) {
    const mine = points.filter((p) => sideOf(p) === s);
    spread(mine.map((p) => top + p.y * scale), GAP, tall).forEach((y, i) => at.set(mine[i]!.id, y));
  }

  const text = (p: FigurePoint) => (
    <>
      <span className="block text-[13px] font-medium leading-tight">{p.label}</span>
      {(p.state || p.note) && <span className={cn('mt-0.5 block text-xs leading-tight tabular-nums', TEXT[p.tone ?? 'default'])}>{p.state && <span className="font-medium">{p.state}{p.note ? ', ' : ''}</span>}{p.note}</span>}
    </>
  );
  const button = 'rounded-md px-2 py-1 outline-none transition-colors duration-(--dur-fast) hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-background aria-pressed:ring-1 aria-pressed:ring-primary aria-pressed:focus-visible:ring-2';

  return (
    <div ref={root} role="group" aria-label={label} dir="ltr" className={cn('relative w-full min-w-0', className)}>
      <div className="relative" style={wide ? { height: tall } : undefined}>
        <div className={wide ? 'absolute' : 'relative'} style={wide ? { left: column, top, width: w - column * 2, height: height * scale } : { aspectRatio: `${width} / ${height}` }}>
          <div className="size-full [&>*]:size-full">{children}</div>
        </div>
        {wide && (
          <svg aria-hidden width={w} height={tall} className="pointer-events-none absolute inset-0">
            {points.map((p) => {
              const left = sideOf(p) === 'left';
              const px = column + p.x * scale;
              const py = top + p.y * scale;
              const y = at.get(p.id)!;
              const edge = left ? column : w - column;
              const bend = left ? Math.min(px, edge + Math.abs(py - y) * 0.5 + 12) : Math.max(px, edge - Math.abs(py - y) * 0.5 - 12);
              const on = value === p.id;
              return <polyline key={p.id} points={`${edge},${y} ${edge + (left ? 10 : -10)},${y} ${bend},${py} ${px},${py}`} fill="none" strokeWidth={on ? 1.5 : 1} className={cn('transition-[stroke] duration-(--dur-fast)', on ? 'stroke-primary' : p.tone === 'destructive' ? 'stroke-destructive' : 'stroke-foreground/35')} />;
            })}
          </svg>
        )}
        {/* the pins repeat the buttons for the mouse; keyboards and screen readers use the labels */}
        {points.map((p, i) => (
          <span
            key={p.id} aria-hidden onClick={() => onValueChange?.(p.id)}
            className={cn('absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full ring-2 ring-background transition-transform duration-(--dur-fast)', onValueChange && 'cursor-pointer', wide ? 'size-2.5' : 'size-5 text-[11px] font-semibold tabular-nums text-background', DOT[p.tone ?? 'default'], value === p.id && 'scale-125 ring-primary')}
            style={wide ? { left: column + p.x * scale, top: top + p.y * scale } : { left: `${(p.x / width) * 100}%`, top: `${(p.y / height) * 100}%` }}
          >
            {!wide && i + 1}
          </span>
        ))}
      </div>
      <ul className={wide ? 'contents' : 'mt-3 grid gap-px sm:grid-cols-2'}>
        {points.map((p, i) => {
          const left = sideOf(p) === 'left';
          return (
            <li key={p.id} className={wide ? 'absolute -translate-y-1/2' : 'flex'} style={wide ? { top: at.get(p.id), width: column - 6, ...(left ? { left: 0 } : { right: 0 }) } : undefined}>
              <button type="button" aria-pressed={onValueChange ? value === p.id : undefined} disabled={!onValueChange} onClick={() => onValueChange?.(p.id)} className={cn(button, 'w-full', wide ? (left ? 'text-right' : 'text-left') : 'flex items-start gap-2.5 text-left')}>
                {!wide && <span className="mt-px w-4 shrink-0 text-right text-xs font-semibold tabular-nums text-muted-foreground">{i + 1}</span>}
                <span className="min-w-0">{text(p)}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

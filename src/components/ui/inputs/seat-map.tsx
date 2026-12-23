'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export type SeatStatus = 'free' | 'taken' | 'held';
export interface Seat { id: string; status: SeatStatus; zone: string; accessible?: boolean }
/** `null` is an aisle. */
export interface SeatRow { label: string; seats: (Seat | null)[] }
export interface SeatZone { id: string; name: string; price: number }

/** Up to four zones, told apart by the bar on the seat, the legend and the seat's own label. */
const BAR = ['bg-[#2563eb] dark:bg-[#3b82f6]', 'bg-[#b45309] dark:bg-[#d97706]', 'bg-[#0d9373] dark:bg-[#0d9d7a]', 'bg-[#a21caf] dark:bg-[#d946ef]'];

/** Writes a row as text: `o` free, `x` taken, `h` held, `w` free wheelchair space, `.` aisle. `seatRow('A', 'oox.oooo', 'stalls')` */
export const seatRow = (label: string, pattern: string, zone: string): SeatRow => {
  let n = 0;
  return { label, seats: [...pattern].map((c) => (c === '.' ? null : { id: `${label}${++n}`, zone, status: c === 'x' ? 'taken' : c === 'h' ? 'held' : 'free', ...(c === 'w' && { accessible: true }) })) };
};

/** The best block of `count` free seats side by side: nearest the middle, and nearer the front when two are equal. Never across an aisle. */
export function findSeats(rows: SeatRow[], count: number, zone?: string): string[] {
  let best: { ids: string[]; cost: number } | undefined;
  rows.forEach((row, r) => {
    const mid = (row.seats.length - 1) / 2;
    for (let i = 0; i + count <= row.seats.length; i++) {
      const block = row.seats.slice(i, i + count);
      if (!block.every((s): s is Seat => s?.status === 'free' && !s.accessible && (!zone || s.zone === zone))) continue;
      const cost = Math.abs(i + (count - 1) / 2 - mid) + r * 0.6;
      if (!best || cost < best.cost) best = { ids: block.map((s) => s.id), cost };
    }
  });
  return best?.ids ?? [];
}

/**
 * Pick seats on a plan: a theatre, a coach, a flight. Click or tap seats, or move with the arrow keys and choose with Space.
 * Seats out of reach say why, and `max` stops the choice with a message instead of ignoring the click.
 */
export function SeatMap({ rows, zones, value, onValueChange, max = 8, stage = 'Stage', curve = 0, size = 26, format = String, canPick = (s) => s.status === 'free', label = 'Seats', className }: {
  rows: SeatRow[];
  zones: SeatZone[];
  value: string[];
  onValueChange: (ids: string[]) => void;
  max?: number;
  /** Name of what the seats face. Empty to leave it out. */
  stage?: string;
  /** How far the ends of a row bend towards the stage, in px. */
  curve?: number;
  size?: number;
  format?: (price: number) => string;
  /** Which seats can be chosen. Staff screens can allow held ones. */
  canPick?: (seat: Seat) => boolean;
  label?: string;
  className?: string;
}) {
  const root = React.useRef<HTMLDivElement>(null);
  const scroller = React.useRef<HTMLDivElement>(null);
  // where the plan is wider than the screen, start at the middle, where people look first
  React.useEffect(() => { const el = scroller.current; if (el) el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2; }, []);
  const first = rows.findIndex((r) => r.seats.some((s) => s && canPick(s)));
  const [at, setAt] = React.useState<[number, number]>([Math.max(first, 0), Math.max(rows[first]?.seats.findIndex((s) => !!s && canPick(s)) ?? 0, 0)]);
  const [said, setSaid] = React.useState('');
  const zone = (id: string) => zones.find((z) => z.id === id);
  const cols = Math.max(...rows.map((r) => r.seats.length));

  const toggle = (s: Seat) => {
    if (value.includes(s.id)) { onValueChange(value.filter((x) => x !== s.id)); setSaid(''); return; }
    if (!canPick(s)) return setSaid(`Seat ${s.id} is ${s.status === 'held' ? 'on hold' : 'taken'}.`);
    if (value.length >= max) return setSaid(`You can choose up to ${max} seats. Remove one first.`);
    onValueChange([...value, s.id]);
    setSaid('');
  };
  const go = (r: number, c: number) => {
    setAt([r, c]);
    root.current?.querySelector<HTMLElement>(`[data-seat="${r}:${c}"]`)?.focus();
  };
  const onKey = (e: React.KeyboardEvent, r: number, c: number) => {
    const step = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }[e.key];
    if (step) {
      e.preventDefault();
      if (step[0] === 0) { for (let i = c + step[1]!; i >= 0 && i < rows[r]!.seats.length; i += step[1]!) if (rows[r]!.seats[i]) return go(r, i); return; }
      const next = rows[r + step[0]!];
      if (!next) return;
      // the seat straight ahead can be an aisle or past the end of a shorter row: take the nearest one
      const pick = next.seats.map((s, i) => (s ? i : -1)).filter((i) => i >= 0).sort((a, b) => Math.abs(a - c) - Math.abs(b - c))[0];
      if (pick !== undefined) go(r + step[0]!, pick);
    } else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggle(rows[r]!.seats[c]!); }
  };

  return (
    <div className={cn('grid min-w-0 gap-4', className)}>
      <div ref={scroller} className="min-w-0 overflow-x-auto pb-1">
        <div className="mx-auto w-max">
          {stage && <div className="mx-auto mb-5 w-3/5 rounded-b-[50%_100%] border-x border-b bg-secondary pb-2 pt-1 text-center text-xs font-medium text-muted-foreground">{stage}</div>}
          <div ref={root} role="grid" aria-label={label} aria-multiselectable dir="ltr" className="grid gap-1.5" style={{ paddingBottom: curve }}>
            {rows.map((row, r) => (
              <div key={row.label} role="row" className="flex items-center gap-1">
                <span role="rowheader" className="w-6 shrink-0 text-center text-[11px] font-medium text-muted-foreground">{row.label}</span>
                <span role="presentation" className="flex flex-1 justify-center gap-1">
                  {row.seats.map((s, c) => {
                    if (!s) return <span key={c} aria-hidden style={{ width: size }} />;
                    const on = value.includes(s.id);
                    const ok = canPick(s);
                    const z = zones.findIndex((x) => x.id === s.zone);
                    const far = (c - (row.seats.length - 1) / 2) / (cols / 2);
                    return (
                      <span
                        key={c} role="gridcell" data-seat={`${r}:${c}`} tabIndex={at[0] === r && at[1] === c ? 0 : -1} aria-selected={on} aria-disabled={!ok && !on ? true : undefined}
                        aria-label={`Row ${row.label}, seat ${s.id.slice(row.label.length)}, ${zone(s.zone)?.name ?? s.zone}, ${format(zone(s.zone)?.price ?? 0)}${s.accessible ? ', wheelchair space' : ''}${s.status === 'taken' ? ', taken' : s.status === 'held' ? ', on hold' : ''}`}
                        title={`${s.id} ${zone(s.zone)?.name ?? ''} ${format(zone(s.zone)?.price ?? 0)}`}
                        onClick={() => { setAt([r, c]); toggle(s); }} onKeyDown={(e) => onKey(e, r, c)}
                        className={cn(
                          'relative grid shrink-0 select-none place-items-center overflow-hidden rounded-t-md rounded-b-[3px] text-[10px] font-medium tabular-nums outline-none transition-[background-color,border-color,color] duration-(--dur-fast) focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background',
                          on ? 'bg-primary text-primary-foreground' : s.status === 'taken' ? 'bg-foreground/10 text-transparent' : cn('border bg-background text-foreground', s.status === 'held' && 'border-dashed border-foreground/50 bg-[repeating-linear-gradient(135deg,transparent_0_3px,var(--border)_3px_5px)] text-transparent'),
                          ok || on ? 'cursor-pointer hover:border-primary' : 'cursor-not-allowed',
                        )}
                        style={{ width: size, height: size, transform: curve ? `translateY(${curve * (1 - far * far)}px)` : undefined }}
                      >
                        {s.accessible ? <Chair /> : s.id.slice(row.label.length)}
                        {!on && s.status !== 'taken' && zones.length > 1 && <span aria-hidden className={cn('absolute inset-x-0 bottom-0 h-[3px]', BAR[z % BAR.length])} />}
                      </span>
                    );
                  })}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
        {zones.length > 1 && zones.map((z, i) => <li key={z.id} className="flex items-center gap-2"><span aria-hidden className={cn('h-[3px] w-4', BAR[i % BAR.length])} /><span className="text-foreground">{z.name}</span> {format(z.price)}</li>)}
        <li className="flex items-center gap-2"><span aria-hidden className="size-3.5 rounded-[3px] bg-foreground/10" />Taken</li>
        {rows.some((r) => r.seats.some((s) => s?.status === 'held')) && <li className="flex items-center gap-2"><span aria-hidden className="size-3.5 rounded-[3px] border border-dashed border-foreground/50 bg-[repeating-linear-gradient(135deg,transparent_0_3px,var(--border)_3px_5px)]" />On hold</li>}
      </ul>
      <p role="status" className="text-center text-[13px] text-muted-foreground empty:-mt-4">{said}</p>
    </div>
  );
}

const Chair = () => (
  <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden><circle cx="10" cy="4.5" r="1.5" /><path d="M10 8v6h6l2 5M10 10.5h4.5M7.5 11.5a5 5 0 1 0 6.8 6.3" /></svg>
);

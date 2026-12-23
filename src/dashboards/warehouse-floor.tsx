'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { FloatingPanel, FloatingStage, type StageSize } from '@/components/ui/floating-stage';
import { formatCurrency, formatDay } from '@/components/ui/format';
import { ClockIcon, TriangleAlertIcon, TruckIcon, XIcon } from '@/components/ui/icons';
import { NumberStepper } from '@/components/ui/number-stepper';
import { Segmented } from '@/components/ui/segmented';
import { Toaster, toast } from '@/components/ui/toast';
import { cn } from '@/lib/utils';

/** `room` is what the rack holds, `use` units picked a day, `wait` days the supplier takes, `box` units in a box, `idle` days since the last pick, `coming` units already ordered. */
export type Rack = { id: string; item: string; stock: number; room: number; use: number; wait: number; box: number; cost: number; idle: number; from: string; coming?: number };
const TODAY = '2026-01-12', PAGE = 12; // racks drawn at a time
const RACKS: Rack[] = [
  { id: 'A1', item: 'Office chair, black', stock: 34, room: 240, use: 11, wait: 5, box: 4, cost: 3200, idle: 0, from: 'Sleek Seating' },
  { id: 'A2', item: 'Office chair, grey', stock: 180, room: 240, use: 7, wait: 5, box: 4, cost: 3200, idle: 0, from: 'Sleek Seating' },
  { id: 'A3', item: 'Visitor chair', stock: 96, room: 160, use: 4, wait: 5, box: 4, cost: 1850, idle: 1, from: 'Sleek Seating' },
  { id: 'A4', item: 'Bar stool', stock: 120, room: 120, use: 0.4, wait: 9, box: 6, cost: 2100, idle: 74, from: 'Sleek Seating' },
  { id: 'B1', item: 'Standing desk', stock: 41, room: 120, use: 5, wait: 7, box: 1, cost: 14500, idle: 0, from: 'Oak and Iron' },
  { id: 'B2', item: 'Desk, 120 cm', stock: 88, room: 120, use: 3, wait: 7, box: 1, cost: 6900, idle: 0, from: 'Oak and Iron' },
  { id: 'B3', item: 'Meeting table', stock: 9, room: 40, use: 1.5, wait: 10, box: 1, cost: 22000, idle: 2, from: 'Oak and Iron' },
  { id: 'B4', item: 'Side table', stock: 58, room: 80, use: 0.9, wait: 7, box: 2, cost: 2400, idle: 31, from: 'Oak and Iron' },
  { id: 'C1', item: 'Desk lamp', stock: 310, room: 400, use: 14, wait: 3, box: 12, cost: 780, idle: 0, from: 'Lumen Supply' },
  { id: 'C2', item: 'Monitor arm', stock: 52, room: 300, use: 9, wait: 3, box: 10, cost: 2650, idle: 0, from: 'Lumen Supply' },
  { id: 'C3', item: 'Cable tray', stock: 260, room: 320, use: 8, wait: 3, box: 20, cost: 340, idle: 0, from: 'Lumen Supply' },
  { id: 'C4', item: 'Floor mat', stock: 140, room: 160, use: 0.6, wait: 6, box: 5, cost: 1150, idle: 58, from: 'Lumen Supply' },
];
const SAFE = 3; // spare days wanted on top of the supplier's time

/** Days until a rack is empty, how urgent that is, and how much to order: enough for 30 days, in full boxes, never more than fits. */
export function advice(r: Rack) {
  const days = r.use ? Math.floor(r.stock / r.use) : Infinity;
  const state = days < r.wait ? 'late' : days < r.wait + SAFE ? 'now' : 'fine';
  const want = Math.min(r.room, Math.ceil(r.use * (30 + r.wait))) - r.stock;
  return { days, state: state as 'late' | 'now' | 'fine', order: Math.max(0, Math.floor(want / r.box) * r.box) };
}

const views = { days: 'Days left', value: 'Money tied up', idle: 'Not moving' } as const;
type View = keyof typeof views;
const money = (n: number) => formatCurrency(n, { compact: true });
const count = (n: number, one: string) => `${n} ${one}${n === 1 ? '' : 's'}`;
const lasts = (r: Rack) => { const { days } = advice(r); return days === Infinity ? 'Not used' : count(days, 'day'); };

/* The floor, drawn in fixed units: x runs along a row, y across the rows, z up. */
const U = 38, OX = 400, OY = 136;
const at = (x: number, y: number, z = 0) => [OX + (x - y) * 0.866 * U, OY + (x + y) * 0.5 * U - z * U] as const;
const face = (...p: (readonly [number, number])[]) => p.map((q) => q.map((n) => n.toFixed(1)).join()).join(' ');
const spot = (i: number) => ({ x: (i % 4) * 4.7, y: Math.floor(i / 4) * 3.3 });

/** A box with three visible sides, shaded from one fill. */
function Cube({ x, y, z, w, d, h, ghost }: { x: number; y: number; z: number; w: number; d: number; h: number; ghost?: boolean }) {
  const top = face(at(x, y, z + h), at(x + w, y, z + h), at(x + w, y + d, z + h), at(x, y + d, z + h));
  const left = face(at(x, y + d, z), at(x + w, y + d, z), at(x + w, y + d, z + h), at(x, y + d, z + h));
  const right = face(at(x + w, y, z), at(x + w, y + d, z), at(x + w, y + d, z + h), at(x + w, y, z + h));
  if (ghost) return <g className="fill-none stroke-primary" strokeDasharray="3 3" strokeWidth={1.2}><polygon points={top} /><polygon points={left} /><polygon points={right} /></g>;
  return <g className="stroke-background/50" strokeWidth={0.6}><polygon points={top} fill="currentColor" /><polygon points={left} fill="currentColor" /><polygon points={left} className="fill-black/15" /><polygon points={right} fill="currentColor" /><polygon points={right} className="fill-black/30" /></g>;
}

function tone(r: Rack, view: View, most: number) {
  if (view === 'days') return { late: 'text-destructive', now: 'text-warning', fine: 'text-[color-mix(in_oklab,var(--foreground)_32%,var(--background))]' }[advice(r).state];
  const part = view === 'value' ? (r.stock * r.cost) / most : r.idle / 60;
  return part > 0.8 ? 'text-primary' : part > 0.42 ? 'text-[color-mix(in_oklab,var(--primary)_62%,var(--background))]' : 'text-[color-mix(in_oklab,var(--primary)_28%,var(--background))]';
}
const word = (r: Rack, view: View) => (view === 'days' ? lasts(r) : view === 'value' ? money(r.stock * r.cost) : r.idle > 7 ? `${r.idle} days` : 'Moving');
const ordered = (racks: Rack[]) => Object.fromEntries(racks.filter((r) => r.coming).map((r) => [r.id, r.coming!]));

/** Wants one row per rack, in floor order (12 are drawn at a time). Pass [] while loading; a new array replaces what is on order, the unsent order stays. */
export default function WarehouseFloor({ racks = RACKS, name = 'Kharadi warehouse', today = TODAY, onOrder }: {
  racks?: Rack[];
  name?: string;
  /** yyyy-mm-dd */
  today?: string;
  /** The lines of an order that was placed, by rack id. `placed` is false when it is undone. */
  onOrder?: (lines: { id: string; qty: number }[], placed: boolean) => void;
}) {
  const [view, setView] = React.useState<View>('days');
  const [chosen, setPicked] = React.useState('');
  const [slip, setSlip] = React.useState<Record<string, number>>({});
  const [coming, setComing] = React.useState<Record<string, number>>(() => ordered(racks));
  const [given, setGiven] = React.useState(racks);
  if (given !== racks) { setGiven(racks); setComing(ordered(racks)); }
  const rack = racks.find((r) => r.id === chosen) ?? racks.find((r) => advice(r).state === 'late') ?? racks[0];
  const picked = rack?.id ?? '', i = rack ? racks.indexOf(rack) : 0, first = Math.floor(i / PAGE) * PAGE;
  const shown = racks.slice(first, first + PAGE);
  const a = rack && advice(rack);
  const most = Math.max(1, ...racks.map((r) => r.stock * r.cost));
  const late = racks.filter((r) => advice(r).state === 'late' && !coming[r.id]);
  const away = late.filter((r) => !shown.includes(r)).length;
  const lines = racks.filter((r) => slip[r.id]);
  const total = lines.reduce((n, r) => n + slip[r.id]! * r.cost, 0);
  const short = racks.filter((r) => advice(r).state !== 'fine' && !slip[r.id] && !coming[r.id]);
  const add = (rs: Rack[]) => setSlip((s) => ({ ...s, ...Object.fromEntries(rs.map((r) => [r.id, advice(r).order || r.box])) }));
  const place = () => {
    const before = coming, was = slip, sent = lines.map((r) => ({ id: r.id, qty: slip[r.id]! }));
    setComing((c) => lines.reduce((n, r) => ({ ...n, [r.id]: (n[r.id] ?? 0) + slip[r.id]! }), c));
    setSlip({});
    onOrder?.(sent, true);
    toast.success(`Ordered ${count(lines.length, 'item')} for ${money(total)}`, undefined, { action: { label: 'Undo', onClick: () => { setComing(before); setSlip(was); onOrder?.(sent, false); } } });
  };
  const p = spot(i - first);
  const [ax, ay] = at(p.x + 2, p.y + 0.5, 3.1);

  const floor = ({ width, floating }: StageSize) => (
    <div className="absolute inset-0 overflow-x-auto bg-muted">
      <svg viewBox="0 0 1100 700" className="mx-auto block h-full min-w-[640px] max-w-none @5xl/stage:absolute @5xl/stage:left-1/2 @5xl/stage:top-[10px] @5xl/stage:h-[700px] @5xl/stage:w-[1100px] @5xl/stage:-translate-x-1/2" role="group" aria-label="Racks on the warehouse floor">
        <polygon points={face(at(-1.4, -1.2), at(19.4, -1.2), at(19.4, 9.6), at(-1.4, 9.6))} className="fill-background stroke-border" />
        {[2.15, 5.45].map((y) => <polygon key={y} points={face(at(-0.4, y - 0.35), at(18.5, y - 0.35), at(18.5, y + 0.35), at(-0.4, y + 0.35))} className="fill-muted" />)}
        {/* the loading bay */}
        <g className="stroke-border" strokeWidth={1.5}>{[0, 1, 2].map((n) => <line key={n} x1={at(3 + n * 3.4, 9.6)[0]} y1={at(3 + n * 3.4, 9.6)[1]} x2={at(3 + n * 3.4, 8.7)[0]} y2={at(3 + n * 3.4, 8.7)[1]} />)}</g>
        {shown.map((r, n) => {
          const s = spot(n);
          const full = r.stock > 0 ? Math.min(12, Math.max(1, Math.round((r.stock / r.room) * 12))) : 0;
          const extra = Math.min(12 - full, Math.round(((coming[r.id] ?? 0) / r.room) * 12));
          const on = r.id === picked;
          const st = advice(r).state;
          const [tx, ty] = at(s.x + 2, s.y + 0.5, 3.1);
          const label = coming[r.id] ? 'On order' : word(r, view), wide = Math.max(88, `${r.id}  ${label}`.length * 6 + 14);
          const flag = view === 'days' && st !== 'fine' && !coming[r.id];
          return (
            <g key={r.id} role="button" tabIndex={0} aria-pressed={on} aria-label={`Rack ${r.id}, ${r.item}, ${r.stock} in stock, ${advice(r).days === Infinity ? 'not used' : `${count(advice(r).days, 'day')} left`}${coming[r.id] ? ', more on order' : st === 'late' ? ', runs out before new stock can come' : st === 'now' ? ', order now' : ''}`}
              onClick={() => setPicked(r.id)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setPicked(r.id); } }}
              className={cn('cursor-pointer outline-none transition-colors duration-(--dur-base) [&:focus-visible>.base]:stroke-ring [&:focus-visible>.base]:stroke-[3]', tone(r, view, most))}>
              <polygon points={face(at(s.x - 0.25, s.y - 0.25), at(s.x + 4.25, s.y - 0.25), at(s.x + 4.25, s.y + 1.25), at(s.x - 0.25, s.y + 1.25))} className={cn('base', on ? 'fill-primary/15 stroke-primary stroke-2' : 'fill-foreground/5 stroke-none')} />
              {Array.from({ length: 12 }, (_, k) => k).map((k) => k < full + extra && <Cube key={k} x={s.x + (k % 4) + 0.06} y={s.y} z={Math.floor(k / 4) * 0.98 + 0.08} w={0.88} d={1} h={0.76} ghost={k >= full} />)}
              <g className="stroke-foreground/50" strokeWidth={1.4}>{[0, 1, 2].map((l) => <polyline key={l} className="fill-none" points={face(at(s.x, s.y + 1, l * 0.98), at(s.x + 4, s.y + 1, l * 0.98), at(s.x + 4, s.y, l * 0.98))} />)}{[[0, 1], [4, 1], [4, 0]].map(([dx, dy]) => { const lo = at(s.x + dx!, s.y + dy!), hi = at(s.x + dx!, s.y + dy!, 3); return <line key={`${dx}${dy}`} x1={lo[0]} y1={lo[1]} x2={hi[0]} y2={hi[1]} />; })}</g>
              <g transform={`translate(${tx} ${ty - 12})`}><g className="@max-2xl/stage:[scale:1.6]">
                <rect x={-wide / 2} y={-13} width={wide} height={22} rx={6} className={cn(on ? 'fill-foreground' : flag && st === 'late' ? 'fill-card stroke-destructive' : 'fill-card stroke-border')} />
                <text textAnchor="middle" y={2.5} className={cn('text-[12px] font-medium', on ? 'fill-background' : flag && st === 'late' ? 'fill-destructive' : 'fill-foreground')}>{r.id}  {label}</text>
              </g></g>
            </g>
          );
        })}
        {shown.some((r) => coming[r.id]) && (
          <g className="animate-[rise_var(--dur-medium)_var(--ease-out)_both]" aria-hidden>
            <g className="text-primary"><Cube x={3.1} y={8.2} z={0.25} w={0.9} d={1.2} h={1.1} /></g>
            <g className="text-[color-mix(in_oklab,var(--foreground)_14%,var(--card))]"><Cube x={0} y={8.2} z={0.25} w={3} d={1.2} h={1.5} /></g>
          </g>
        )}
        {/* ties the rack to its note in the corner */}
        {floating && rack && <g className="pointer-events-none"><polyline className="fill-none stroke-foreground" strokeWidth={1.25} points={`${ax},${ay - 26} ${ax},${ax < width / 2 + 250 ? 24 : 200} ${width / 2 + 290},${ax < width / 2 + 250 ? 24 : 200}`} /><circle cx={ax} cy={ay - 26} r={3} className="fill-foreground" /></g>}
      </svg>
    </div>
  );

  return (
    <>
      <Toaster />
      <FloatingStage height={790} sceneClassName="h-[26rem]" className="rounded-2xl border" backdrop={floor}>
        <FloatingPanel bare x="1.75rem" y="1.5rem" width={300}>
          <p className="text-[13px] text-muted-foreground">{name}, {formatDay(today, { weekday: 'long', day: 'numeric', month: 'long' })}</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-balance">{!racks.length ? 'No racks to show yet' : late.length ? `${count(late.length, 'rack')} will be empty before new stock can come` : 'Every rack lasts until new stock comes'}</h1>
          {short.length > 0 && <Button size="sm" className="mt-4" onClick={() => add(short)}>Add all {short.length} to the order</Button>}
          {racks.length > PAGE && (
            <div className="mt-4 flex items-center gap-2 text-[13px] @5xl/stage:max-w-36 @5xl/stage:flex-wrap">
              <Button size="sm" variant="outline" disabled={!first} onClick={() => setPicked(racks[first - PAGE]!.id)}>Back</Button>
              <Button size="sm" variant="outline" disabled={first + PAGE >= racks.length} onClick={() => setPicked(racks[first + PAGE]!.id)}>Next</Button>
              <span role="status" className="tabular-nums text-muted-foreground @5xl/stage:basis-full">Racks {first + 1} to {first + shown.length} of {racks.length}{away > 0 && `, ${away} more late elsewhere`}</span>
            </div>
          )}
        </FloatingPanel>

        {rack && a && <FloatingPanel key={picked} movable={false} title={rack.item} note={`Rack ${rack.id}, from ${rack.from}`} width={264} at="top-right" className="@5xl/stage:animate-[rise_var(--dur-base)_var(--ease-out)_both]">
          <dl className="grid grid-cols-2 gap-x-3 gap-y-2.5 text-[13px]">
            <div><dt className="text-xs text-muted-foreground">In stock</dt><dd className="font-semibold tabular-nums">{rack.stock} of {rack.room}</dd></div>
            <div><dt className="text-xs text-muted-foreground">Goes out</dt><dd className="font-semibold tabular-nums">{rack.use} a day</dd></div>
            <div><dt className="text-xs text-muted-foreground">Lasts</dt><dd className="font-semibold tabular-nums">{lasts(rack)}</dd></div>
            <div><dt className="text-xs text-muted-foreground">New stock takes</dt><dd className="font-semibold tabular-nums">{count(rack.wait, 'day')}</dd></div>
          </dl>
          <p className={cn('mt-3 flex items-start gap-1.5 text-[13px]', a.state === 'late' && !coming[picked] ? 'text-destructive' : 'text-muted-foreground')}>
            {coming[picked] ? <><TruckIcon className="mt-0.5 size-3.5 shrink-0" />{coming[picked]} on the way, here in {count(rack.wait, 'day')}.</> : a.state === 'late' ? <><TriangleAlertIcon className="mt-0.5 size-3.5 shrink-0" />Empty for {count(rack.wait - a.days, 'day')}, even if you order today.</> : a.state === 'now' ? <><ClockIcon className="mt-0.5 size-3.5 shrink-0" />Order in the next {count(Math.max(1, a.days - rack.wait), 'day')}.</> : rack.idle > 30 ? <><ClockIcon className="mt-0.5 size-3.5 shrink-0" />Nobody has picked this for {rack.idle} days.</> : 'No need to order yet.'}
          </p>
          <Button size="sm" variant={a.state === 'fine' ? 'outline' : 'primary'} className="mt-3 w-full" disabled={!!slip[picked] || !!coming[picked]} onClick={() => add([rack])}>{coming[picked] ? 'Ordered' : slip[picked] ? 'On the order' : `Order ${a.order || rack.box}`}</Button>
        </FloatingPanel>}

        <FloatingPanel title="New order" note={lines.length ? `${count(lines.length, 'item')}, ${count(new Set(lines.map((r) => r.from)).size, 'supplier')}` : 'Nothing on it yet'} at="bottom-left" width={290}>
          {lines.length === 0 ? <p className="text-[13px] text-muted-foreground">Pick a rack and press Order. The amount covers 30 days and fits the rack.</p> : (
            <>
              <ul className="-mx-1 max-h-44 divide-y overflow-y-auto px-1">
                {lines.map((r) => (
                  <li key={r.id} className="py-2.5">
                    <div className="flex items-start gap-2"><p className="min-w-0 flex-1 text-[13px] font-medium">{r.item}<span className="block text-xs font-normal text-muted-foreground">Rack {r.id}, boxes of {r.box}</span></p><button type="button" aria-label={`Take ${r.item} off the order`} onClick={() => setSlip(({ [r.id]: _, ...rest }) => rest)} className="grid size-7 shrink-0 place-items-center rounded-md text-muted-foreground outline-none hover:bg-secondary hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"><XIcon className="size-3.5" /></button></div>
                    <div className="mt-1.5 flex items-center justify-between gap-2"><NumberStepper label={`Units of ${r.item}`} value={slip[r.id]!} step={r.box} min={r.box} max={Math.max(r.box, r.room - r.stock)} onValueChange={(n) => setSlip((s) => ({ ...s, [r.id]: n }))} /><span className="text-[13px] tabular-nums">{money(slip[r.id]! * r.cost)}</span></div>
                  </li>
                ))}
              </ul>
              <p className="mt-2 flex items-baseline justify-between border-t pt-3 text-sm"><span className="text-muted-foreground">Total</span><span className="text-lg font-semibold tabular-nums">{formatCurrency(total)}</span></p>
              <Button className="mt-3 w-full" onClick={place}>Place the order</Button>
            </>
          )}
        </FloatingPanel>

        <FloatingPanel at="bottom-right" width="auto" aria-label="What the colours show" className="@5xl/stage:rounded-2xl" bodyClassName="flex flex-wrap items-center gap-x-5 gap-y-2 !p-2">
          <Segmented className="@max-2xl/stage:w-full @max-2xl/stage:[&_button]:flex-1 @max-2xl/stage:[&_button]:justify-center @max-2xl/stage:[&_button]:whitespace-nowrap @max-2xl/stage:[&_button]:px-1" value={view} onValueChange={setView} options={(Object.keys(views) as View[]).map((value) => ({ value, label: views[value] }))} />
          <ul className="flex flex-wrap gap-x-4 gap-y-1 pe-3 ps-1 text-xs text-muted-foreground">
            {(view === 'days' ? [['bg-destructive', 'Empty too soon'], ['bg-warning', 'Order now'], ['bg-foreground/30', 'Fine']] : [['bg-primary/30', 'Little'], ['bg-primary/65', 'Some'], ['bg-primary', view === 'value' ? 'Most money' : 'Longest']]).map(([c, t]) => <li key={t} className="flex items-center gap-1.5"><span aria-hidden className={cn('size-2.5 rounded-[3px]', c)} />{t}</li>)}
            {Object.keys(coming).length > 0 && <li className="flex items-center gap-1.5"><span aria-hidden className="size-2.5 rounded-[3px] border border-dashed border-primary" />On the way</li>}
          </ul>
        </FloatingPanel>
      </FloatingStage>
    </>
  );
}

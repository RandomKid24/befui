'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';

// One day of a solar home drawn as a clock: noon at the top, every half hour a bar. Move an appliance and the day is worked out again.
const SLOTS = 48;
const CAPACITY = 8; // battery, kWh
const FLOW = 1.5; // most the battery takes or gives in half an hour, kWh
const START = 2;
const EXPORT = 3; // ₹ earned per kWh sent out
const hour = (s: number) => s / 2;
const rate = (s: number) => (hour(s) >= 18 && hour(s) < 22 ? 10.5 : hour(s) >= 22 || hour(s) < 6 ? 5.5 : 7.5);
const sun = (s: number) => { const h = hour(s) + 0.25; return h < 6 || h > 18.5 ? 0 : 5.4 * Math.sin((Math.PI * (h - 6)) / 12.5) ** 1.3; };
const HOUSE = [0.4, 0.35, 0.35, 0.35, 0.4, 0.6, 1.1, 1.4, 1, 0.7, 0.6, 0.6, 0.8, 0.8, 0.6, 0.6, 0.7, 1, 1.6, 2, 1.9, 1.5, 0.9, 0.5]; // kW each hour
type Appliance = { id: string; name: string; kw: number; slots: number; start: number };
const PLANNED: Appliance[] = [
  { id: 'car', name: 'Car charger', kw: 3, slots: 6, start: 38 },
  { id: 'heater', name: 'Water heater', kw: 2, slots: 2, start: 12 },
  { id: 'washer', name: 'Washing machine', kw: 1.8, slots: 3, start: 36 },
  { id: 'dishes', name: 'Dishwasher', kw: 1.4, slots: 3, start: 42 },
];
const running = (a: Appliance, s: number) => s >= a.start && s < a.start + a.slots;

function simulate(list: Appliance[]) {
  let level = START;
  let cost = 0;
  const rows = Array.from({ length: SLOTS }, (_, s) => {
    const use = HOUSE[Math.floor(hour(s))]! / 2 + list.reduce((t, a) => t + (running(a, s) ? a.kw / 2 : 0), 0);
    const made = sun(s) / 2;
    const direct = Math.min(use, made);
    const stored = Math.min(made - direct, FLOW, CAPACITY - level);
    const sold = made - direct - stored;
    const battery = Math.min(use - direct, FLOW, level);
    const grid = use - direct - battery;
    level += stored - battery;
    cost += grid * rate(s) - sold * EXPORT;
    return { use, made, direct, battery, grid, stored, sold, level };
  });
  const used = rows.reduce((t, r) => t + r.use, 0);
  return { rows, cost, own: 1 - rows.reduce((t, r) => t + r.grid, 0) / used };
}
/** Puts each appliance, biggest first, where the whole day costs least. ponytail: one pass, not every combination; for these four it finds the true best, a longer list may need a second pass. */
function cheapest(list: Appliance[]) {
  return [...list].sort((a, b) => b.kw * b.slots - a.kw * a.slots).reduce((plan, a) => {
    let best = plan;
    let low = Infinity;
    for (let start = 0; start <= SLOTS - a.slots; start++) {
      const trial = plan.map((x) => (x.id === a.id ? { ...x, start } : x));
      const { cost } = simulate(trial);
      if (cost < low - 0.001) { low = cost; best = trial; }
    }
    return best;
  }, list);
}

const C = 220;
const INNER = 112;
const PER_KW = 11.5;
const at = (r: number, s: number) => { const a = (s / SLOTS) * 2 * Math.PI + Math.PI / 2; return [C + r * Math.cos(a), C + r * Math.sin(a)] as const; };
const arc = (r0: number, r1: number, s0: number, s1: number) => {
  const big = s1 - s0 > SLOTS / 2 ? 1 : 0;
  const p = (r: number, s: number) => at(r, s).map((n) => n.toFixed(2)).join(' ');
  return `M${p(r0, s0)}A${r0} ${r0} 0 ${big} 1 ${p(r0, s1)}L${p(r1, s1)}A${r1} ${r1} 0 ${big} 0 ${p(r1, s0)}Z`;
};
const time = (s: number) => `${String(Math.floor(hour(s)) % 24).padStart(2, '0')}:${s % 2 ? '30' : '00'}`;
const SOURCES = [['direct', 'Sun', 'var(--sun)'], ['battery', 'Battery', 'var(--store)'], ['grid', 'Grid', 'var(--grid)']] as const;
const rupees = (n: number) => `₹${Math.round(n)}`;

export default function EnergyDay() {
  const [list, setList] = React.useState(PLANNED);
  const [slot, setSlot] = React.useState(39);
  const dial = React.useRef<SVGSVGElement>(null);
  const day = React.useMemo(() => simulate(list), [list]);
  const before = React.useMemo(() => simulate(PLANNED).cost, []);
  const r = day.rows[slot]!;
  const saved = before - day.cost;
  const doing = list.filter((a) => running(a, slot)).map((a) => a.name.toLowerCase());

  const point = (e: React.PointerEvent) => {
    const b = dial.current!.getBoundingClientRect();
    const a = Math.atan2(e.clientY - b.top - b.height / 2, e.clientX - b.left - b.width / 2) - Math.PI / 2;
    setSlot(Math.floor(((a / (2 * Math.PI) + 2) % 1) * SLOTS));
  };
  const key = (e: React.KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 4, PageDown: -4 }[e.key];
    if (!step) return;
    e.preventDefault();
    setSlot((s) => (s + step + SLOTS) % SLOTS);
  };
  const says = `${time(slot)}, using ${(r.use * 2).toFixed(1)} kilowatts: ${SOURCES.filter(([k]) => r[k] > 0.005).map(([k, n]) => `${n.toLowerCase()} ${Math.round((r[k] / r.use) * 100)} percent`).join(', ')}`;

  return (
    <div className="overflow-hidden rounded-2xl border bg-background text-left text-foreground [--grid:#3f6fd1] [--store:#0f9d72] [--sun:#c98500] dark:[--grid:#3987e5] dark:[--store:#199e70]">
      <div className="grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <section aria-label="Your day" className="bg-muted p-4 sm:p-6">
          <div className="relative mx-auto max-w-[35rem]">
            <svg
              ref={dial} viewBox="-14 -14 468 468" role="slider" tabIndex={0} aria-label="Time of day" aria-valuemin={0} aria-valuemax={SLOTS - 1} aria-valuenow={slot} aria-valuetext={says} onKeyDown={key}
              onPointerDown={(e) => { e.currentTarget.setPointerCapture?.(e.pointerId); point(e); }} onPointerMove={(e) => { if (e.buttons) point(e); }}
              className="block w-full cursor-pointer touch-none rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {[2, 4, 6].map((kw) => <circle key={kw} cx={C} cy={C} r={INNER + kw * PER_KW} className="fill-none stroke-border" />)}
              <path d={`${day.rows.map((x, s) => `${s ? 'L' : 'M'}${at(INNER + x.made * 2 * PER_KW, s + 0.5).map((n) => n.toFixed(1)).join(' ')}`).join('')}Z`} fill="var(--sun)" fillOpacity=".13" stroke="var(--sun)" strokeOpacity=".7" strokeDasharray="2 3" />
              <circle cx={C} cy={C} r={INNER} className="fill-muted" />
              {day.rows.map((x, s) => {
                let from = INNER;
                return SOURCES.map(([k, , fill]) => {
                  if (x[k] < 0.01) return null;
                  const r0 = from;
                  from += x[k] * 2 * PER_KW;
                  return <path key={`${s}${k}`} d={arc(r0 + (r0 > INNER ? 1 : 0), Math.max(from, r0 + 1.2), s + 0.1, s + 0.9)} fill={fill} opacity={s === slot ? 1 : 0.82} />;
                });
              })}
              {list.map((a, k) => <path key={a.id} d={arc(INNER - 9 - k * 7, INNER - 5 - k * 7, a.start, a.start + a.slots)} className={cn(running(a, slot) ? 'fill-foreground' : 'fill-muted-foreground/45')} />)}
              {[2, 4, 6].map((kw) => { const [x, y] = at(INNER + kw * PER_KW + 7, 5.5); return <text key={kw} x={x} y={y} textAnchor="middle" dominantBaseline="middle" className="fill-muted-foreground text-[10px] max-sm:text-[14px]">{kw} kW</text>; })}
              {[0, 6, 12, 18].map((h) => { const [x, y] = at(210, h * 2); return <text key={h} x={x} y={y} textAnchor="middle" dominantBaseline="middle" className="fill-muted-foreground text-[12px] tabular-nums max-sm:text-[16px]">{time(h * 2)}</text>; })}
              <line x1={at(INNER - 34, slot + 0.5)[0]} y1={at(INNER - 34, slot + 0.5)[1]} x2={at(196, slot + 0.5)[0]} y2={at(196, slot + 0.5)[1]} strokeWidth="1.5" className="stroke-foreground" />
              <circle cx={at(196, slot + 0.5)[0]} cy={at(196, slot + 0.5)[1]} r="7" strokeWidth="2" className="fill-foreground stroke-background" />
            </svg>
            <div aria-hidden className="pointer-events-none absolute inset-0 grid place-content-center text-center">
              <p className="text-xs tabular-nums text-muted-foreground">{time(slot)}</p>
              <p className="text-2xl font-semibold leading-tight tracking-tight tabular-nums sm:text-4xl">{(r.use * 2).toFixed(1)}</p>
              <p className="text-xs text-muted-foreground">kW in use</p>
            </div>
          </div>
          <dl className="mx-auto mt-4 grid max-w-[35rem] grid-cols-3 gap-3 text-[13px]">
            {SOURCES.map(([k, label, fill]) => (
              <div key={k} className="border-t-2 pt-2" style={{ borderColor: fill }}><dt className="text-muted-foreground">{label}</dt><dd className="text-lg font-semibold tabular-nums">{(r[k] * 2).toFixed(1)} kW</dd></div>
            ))}
          </dl>
          <p className="mx-auto mt-3 min-h-10 max-w-[35rem] text-[13px] text-muted-foreground">{doing.length ? `Running now: ${doing.join(', ')}. ` : 'No big appliance is on. '}{r.sold > 0.01 ? `${(r.sold * 2).toFixed(1)} kW of sun is spare and goes out to the grid.` : r.stored > 0.01 ? 'Spare sun is filling the battery.' : ''}</p>
        </section>

        <div className="flex flex-col divide-y">
          <header className="p-5 sm:p-6">
            <h1 className="text-sm text-muted-foreground">{day.cost < 0 ? 'Today the grid pays you' : 'Today’s electricity costs'}</h1>
            <p className="mt-1 text-5xl font-semibold tracking-tight tabular-nums">{rupees(Math.abs(day.cost))}</p>
            <p className="mt-2 text-sm" aria-live="polite">{Math.round(day.own * 100)}% from your own roof and battery. <span className="text-muted-foreground">{Math.round(saved) > 0 ? `${rupees(saved)} less than this morning’s plan.` : Math.round(saved) < 0 ? `${rupees(-saved)} more than this morning’s plan.` : 'This is this morning’s plan.'}</span></p>
            <div className="mt-4 flex flex-wrap gap-2"><Button size="sm" onClick={() => setList(cheapest(list))}>Find the cheapest times</Button><Button size="sm" variant="ghost" disabled={list.every((a, k) => a.start === PLANNED[k]!.start)} onClick={() => setList(PLANNED)}>Back to the plan</Button></div>
          </header>

          <section aria-labelledby="ed-when" className="flex-1 p-5 sm:p-6">
            <h2 id="ed-when" className="text-sm font-semibold">When things run</h2>
            <ul className="mt-3 grid gap-4">
              {list.map((a) => (
                <li key={a.id}>
                  <label className="block">
                    <span className="flex items-baseline justify-between gap-3 text-[13px]"><span className="font-medium">{a.name}</span><span className="tabular-nums text-muted-foreground">{time(a.start)} to {time(a.start + a.slots)}, {a.kw} kW</span></span>
                    <Slider min={0} max={SLOTS - a.slots} value={a.start} showValue={false} aria-valuetext={`Starts at ${time(a.start)}`} onValueChange={(start) => { setList((l) => l.map((x) => (x.id === a.id ? { ...x, start } : x))); setSlot(start); }} className="mt-1 pt-0" />
                  </label>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="ed-battery" className="p-5 sm:p-6">
            <div className="flex items-baseline justify-between gap-3"><h2 id="ed-battery" className="text-sm font-semibold">Battery</h2><p className="text-[13px] tabular-nums text-muted-foreground">{r.level.toFixed(1)} of {CAPACITY} kWh at {time(slot + 1)}</p></div>
            <div role="img" aria-label={`Battery through the day, fullest at ${Math.max(...day.rows.map((x) => x.level)).toFixed(1)} kilowatt hours`} className="mt-3 flex h-20 items-end gap-px border-b">
              {day.rows.map((x, s) => <span key={s} title={`${time(s + 1)}, ${x.level.toFixed(1)} kWh`} onPointerEnter={() => setSlot(s)} className="flex h-full flex-1 items-end"><span className={cn('w-full rounded-t-[2px] bg-(--store) transition-[height] duration-(--dur-base) motion-reduce:transition-none', s !== slot && 'opacity-45')} style={{ height: `${Math.max(2, (x.level / CAPACITY) * 100)}%` }} /></span>)}
            </div>
            <div aria-hidden className="mt-1 flex justify-between text-[11px] tabular-nums text-muted-foreground"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>24:00</span></div>
          </section>
        </div>
      </div>
    </div>
  );
}

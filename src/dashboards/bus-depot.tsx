'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { AlertCircleIcon, CheckIcon } from '@/components/ui/icons';
import { Segmented } from '@/components/ui/segmented';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';

// A night in an electric bus depot. The site may only draw so much power, so every quarter of an hour it is shared out again, and each bus is either ready in time or not.
const STEPS = 38; // quarter hours, 21:00 to 06:30
type Bus = { id: string; route: string; arrive: number; leave: number; at: number; need: number; max: number };
type Rule = 'arrival' | 'leaving';
const CAP = 320; // kWh in a full battery
const BUSES: Bus[] = [
  { id: '4102', route: '12 Harbour', arrive: 0, leave: 34, at: 0.3, need: 0.9, max: 80 }, { id: '4107', route: '12 Harbour', arrive: 0, leave: 36, at: 0.24, need: 0.9, max: 80 }, { id: '4111', route: '8 Ring', arrive: 1, leave: 38, at: 0.4, need: 0.85, max: 80 },
  { id: '4115', route: '31 Airport', arrive: 2, leave: 37, at: 0.18, need: 0.95, max: 150 }, { id: '4116', route: '31 Airport', arrive: 4, leave: 18, at: 0.22, need: 0.95, max: 150 }, { id: '4120', route: '5 Market', arrive: 5, leave: 35, at: 0.35, need: 0.85, max: 80 },
  { id: '4123', route: '5 Market', arrive: 6, leave: 38, at: 0.45, need: 0.85, max: 80 }, { id: '4128', route: '40 Night', arrive: 8, leave: 22, at: 0.28, need: 0.8, max: 150 }, { id: '4131', route: '8 Ring', arrive: 9, leave: 32, at: 0.2, need: 0.85, max: 80 },
  { id: '4134', route: '22 Hills', arrive: 10, leave: 28, at: 0.15, need: 0.95, max: 150 },
];
const clock = (s: number) => { const m = 21 * 60 + s * 15; return `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };
const cheap = (s: number) => s >= 12 && s < 32; // midnight to five
const PRICE = { cheap: 5.2, dear: 9.6 };

/** Shares the site's power out, one quarter hour at a time. By arrival, the first in takes what it can. By leaving time, whoever has the least time to spare goes first. */
export function charge(limit: number, rule: Rule) {
  const kwh = BUSES.map((b) => b.at * CAP);
  const kw: number[][] = [];
  const level: number[][] = [];
  for (let s = 0; s < STEPS; s++) {
    level.push([...kwh]);
    const spare = (i: number) => BUSES[i]!.leave - s - ((BUSES[i]!.need * CAP - kwh[i]!) / BUSES[i]!.max) * 4;
    const here = BUSES.map((_, i) => i).filter((i) => s >= BUSES[i]!.arrive && s < BUSES[i]!.leave && kwh[i]! < BUSES[i]!.need * CAP - 0.01);
    here.sort((a, b) => (rule === 'arrival' ? BUSES[a]!.arrive - BUSES[b]!.arrive || a - b : spare(a) - spare(b)));
    let left = limit;
    const now = BUSES.map(() => 0);
    for (const i of here) {
      const give = Math.min(BUSES[i]!.max, left, (BUSES[i]!.need * CAP - kwh[i]!) * 4);
      now[i] = give; left -= give; kwh[i]! += give / 4;
    }
    kw.push(now);
  }
  level.push([...kwh]);
  const short = BUSES.map((b, i) => Math.max(0, b.need - level[b.leave]![i]! / CAP)).map((x) => (x < 0.005 ? 0 : x));
  const cost = kw.reduce((t, row, s) => t + (row.reduce((a, b) => a + b, 0) / 4) * (cheap(s) ? PRICE.cheap : PRICE.dear), 0);
  return { kw, level, short, cost, late: short.filter(Boolean).length };
}
/** The smallest site limit, in steps of 10 kW, that gets every bus out on time. */
export const enough = (rule: Rule) => { for (let l = 150; l <= 700; l += 10) if (!charge(l, rule).late) return l; return undefined; };

const ROW = 46;
export default function BusDepot() {
  const [limit, setLimit] = React.useState(240);
  const [rule, setRule] = React.useState<Rule>('arrival');
  const [step, setStep] = React.useState(14);
  const [picked, setPicked] = React.useState(4);
  const night = React.useMemo(() => charge(limit, rule), [limit, rule]);
  const least = React.useMemo(() => enough(rule), [rule]);
  const now = night.kw[step]!;
  const total = now.reduce((a, b) => a + b, 0);
  const tall = ROW * BUSES.length;
  const px = 0.27; // px per kW, the same at every limit; the widest ribbon still fits its bus
  const bus = BUSES[picked]!;
  let from = (tall - total * px) / 2;
  const late = BUSES.filter((_, i) => night.short[i]);
  const here = (b: Bus) => step >= b.arrive && step < b.leave;

  return (
    <div className="overflow-hidden rounded-2xl border bg-background text-left text-foreground">
      <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 px-5 py-5 sm:px-6">
        <div>
          <p className="text-[13px] text-muted-foreground">Kolshet depot, the night of Monday 12 January</p>
          <h1 className="mt-1 text-2xl font-semibold leading-tight tracking-tight">{late.length ? `${late.length} ${late.length === 1 ? 'bus leaves' : 'buses leave'} without enough charge` : `All ${BUSES.length} buses leave with enough charge`}</h1>
          <p role="status" className="mt-1 text-[13px] text-muted-foreground">{late.length ? late.map((b) => `${b.id} at ${clock(b.leave)}`).join(', ') : `The night costs ₹${Math.round(night.cost).toLocaleString('en-IN')}.`}</p>
        </div>
        <div className="grid gap-1.5"><p id="bd-rule" className="text-[13px] text-muted-foreground">Who charges first</p><div role="group" aria-labelledby="bd-rule"><Segmented value={rule} onValueChange={setRule} options={[{ value: 'arrival', label: 'First to arrive' }, { value: 'leaving', label: 'Least time to spare' }]} /></div></div>
      </header>

      <section aria-label="Power at this moment" className="border-y bg-muted px-4 py-5 sm:px-6">
        <div className="grid grid-cols-[5.5rem_minmax(1.5rem,1fr)_minmax(0,17rem)] sm:grid-cols-[8rem_minmax(3rem,1fr)_minmax(0,26rem)]">
          <div className="relative" style={{ height: tall }}>
            <div className="absolute inset-y-0 end-0 flex flex-col justify-center">
              <div className="relative w-3 rounded-s-[3px] border border-e-0 border-foreground/40 sm:w-4" style={{ height: limit * px }}><div className="absolute inset-x-0 top-1/2 -translate-y-1/2 bg-primary transition-[height] duration-(--dur-base) motion-reduce:transition-none" style={{ height: total * px }} /></div>
            </div>
            <div className="absolute start-0 top-1/2 w-[4.25rem] -translate-y-1/2 sm:w-24"><p className="text-xs text-muted-foreground">From the grid</p><p className="text-2xl font-semibold leading-tight tracking-tight tabular-nums">{Math.round(total)}</p><p className="text-xs text-muted-foreground">of {limit} kW</p></div>
          </div>
          <svg aria-hidden viewBox={`0 0 100 ${tall}`} preserveAspectRatio="none" className="block w-full" style={{ height: tall }}>
            {BUSES.map((b, i) => {
              const w = now[i]! * px;
              if (w < 0.3) return null;
              const a = from;
              from += w;
              const mid = i * ROW + ROW / 2 - 1 - w / 2;
              return <path key={b.id} d={`M0 ${a}C50 ${a} 50 ${mid} 100 ${mid}v${w}C50 ${mid + w} 50 ${a + w} 0 ${a + w}Z`} className={cn('transition-[fill] duration-(--dur-fast)', i === picked ? 'fill-primary' : cheap(step) ? 'fill-primary/40' : 'fill-primary/30')} />;
            })}
          </svg>
          <ul aria-label="Buses">
            {BUSES.map((b, i) => {
              const full = night.level[Math.min(step, b.leave)]![i]! / CAP;
              const bad = night.short[i]! > 0;
              return (
                <li key={b.id} style={{ height: ROW }} className="flex items-center">
                  <button
                    type="button" aria-pressed={picked === i} onClick={() => setPicked(i)}
                    aria-label={`Bus ${b.id}, route ${b.route}, ${Math.round(full * 100)} percent, ${now[i] ? `charging at ${Math.round(now[i]!)} kilowatts` : 'not charging'}, leaves at ${clock(b.leave)}, ${bad ? 'will not have enough' : 'will be ready'}`}
                    className="grid w-full grid-cols-[4.75rem_minmax(0,1fr)] items-center gap-2 rounded-md pe-2 text-left outline-none transition-colors duration-(--dur-fast) hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-background aria-pressed:shadow-sm sm:grid-cols-[7rem_4rem_minmax(0,1fr)_auto] sm:gap-3"
                  >
                    <Coach level={full} mark={b.need} away={!here(b)} bad={bad} />
                    <span className="min-w-0 text-xs leading-tight sm:contents"><span className="block font-mono font-medium sm:text-[13px]">{b.id}</span><span className="block truncate text-muted-foreground sm:text-[13px]">{!here(b) && step < b.arrive ? `in at ${clock(b.arrive)}` : <><span className="max-sm:hidden">{b.route}</span><span className="sm:hidden">out {clock(b.leave)}</span></>}</span></span>
                    <span className="hidden items-center gap-1.5 text-[13px] tabular-nums sm:flex">{bad ? <AlertCircleIcon className="size-4 text-destructive" /> : <CheckIcon className="size-4 text-success" />}{clock(b.leave)}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_21rem]">
        <section aria-labelledby="bd-night" className="min-w-0 p-5 sm:p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1"><h2 id="bd-night" className="text-lg font-semibold tracking-tight tabular-nums">{clock(step)}</h2><p className="text-[13px] text-muted-foreground">{cheap(step) ? 'Cheap power, ₹5.20 a unit' : 'Full price, ₹9.60 a unit'}</p></div>
          <div className="relative mt-4 rounded-sm has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-background">
            <div aria-hidden className="relative flex h-32 items-end gap-px border-b">
              <span className="absolute inset-y-0 bg-foreground/5" style={{ insetInlineStart: `${(12 / STEPS) * 100}%`, width: `${(20 / STEPS) * 100}%` }} />
              {night.kw.map((row, s) => { const all = row.reduce((a, b) => a + b, 0); return <span key={s} className="relative flex h-full flex-1 flex-col justify-end gap-px"><span className={s === step ? 'bg-primary/50' : 'bg-primary/25'} style={{ height: `${((all - row[picked]!) / 700) * 100}%` }} /><span className={s === step ? 'bg-primary' : 'bg-primary/70'} style={{ height: `${(row[picked]! / 700) * 100}%` }} /></span>; })}
              <span className="absolute inset-x-0 border-t border-dashed border-foreground/60" style={{ bottom: `${(limit / 700) * 100}%` }} />
              <span className="absolute end-0 text-[11px] text-muted-foreground" style={{ bottom: `calc(${(limit / 700) * 100}% + 3px)` }}>Limit {limit} kW</span>
            </div>
            <input type="range" min={0} max={STEPS - 1} value={step} onChange={(e) => setStep(+e.target.value)} aria-label="Time" aria-valuetext={`${clock(step)}, ${Math.round(total)} of ${limit} kilowatts`} className="absolute inset-0 size-full cursor-ew-resize opacity-0" />
          </div>
          <div aria-hidden className="mt-1.5 flex justify-between text-[11px] tabular-nums text-muted-foreground"><span>21:00</span><span>23:00</span><span>01:00</span><span>03:00</span><span>05:00</span><span>06:30</span></div>
          <p className="mt-2 text-xs text-muted-foreground">Drag along the night. The dark part of each bar is bus {bus.id}, and the shaded hours are cheap.</p>
        </section>
        <aside className="flex flex-col divide-y border-t lg:border-s lg:border-t-0">
          <section aria-labelledby="bd-bus" className="p-5 sm:p-6">
            <h2 id="bd-bus" className="text-sm font-semibold"><span className="font-mono">{bus.id}</span>, route {bus.route}</h2>
            <p className={cn('mt-2 flex items-start gap-2 text-[13px]', !night.short[picked] && 'text-muted-foreground')}>{night.short[picked] ? <AlertCircleIcon className="mt-0.5 size-4 shrink-0 text-destructive" /> : <CheckIcon className="mt-0.5 size-4 shrink-0 text-success" />}{night.short[picked] ? `Leaves at ${clock(bus.leave)} with ${Math.round((bus.need - night.short[picked]!) * 100)}%. The route needs ${Math.round(bus.need * 100)}%.` : `Has the ${Math.round(bus.need * 100)}% it needs by ${clock(night.level.findIndex((l) => l[picked]! >= bus.need * CAP - 0.1))}, and leaves at ${clock(bus.leave)}.`}</p>
          </section>
          <section className="flex-1 p-5 sm:p-6">
            <label className="block"><span className="flex items-baseline justify-between gap-3 text-sm"><span className="font-semibold">Site limit</span><span className="tabular-nums">{limit} kW</span></span><Slider min={150} max={600} step={10} value={limit} onValueChange={setLimit} showValue={false} aria-valuetext={`${limit} kilowatts`} className="mt-1 pt-0" /></label>
            <p className="mt-3 text-[13px] text-muted-foreground">{least ? <>Charging this way, <span className="text-foreground">{least} kW is enough</span> for every bus.</> : 'No limit up to 700 kW gets every bus out this way.'}</p>
            <Button variant="outline" size="sm" className="mt-3" disabled={!least || least === limit} onClick={() => least && setLimit(least)}>Set the limit to {least} kW</Button>
          </section>
        </aside>
      </div>
    </div>
  );
}

/** A bus from the side; its body is the battery, with a mark at the charge the route needs. */
function Coach({ level, mark, away, bad }: { level: number; mark: number; away: boolean; bad: boolean }) {
  return (
    <svg viewBox="0 0 112 36" aria-hidden className={cn('block w-full transition-opacity duration-(--dur-base)', away && 'opacity-35')}>
      <rect x="2" y="3" width="106" height="25" rx="4" className="fill-background" />
      <rect x="2" y="17" width={106 * level} height="11" className={cn('transition-[width] duration-(--dur-base) motion-reduce:transition-none', bad ? 'fill-destructive/60' : 'fill-success/60')} />
      <rect x="2" y="3" width="106" height="25" rx="4" fill="none" strokeWidth="1.5" className="stroke-foreground/70" />
      {[9, 26, 43, 60, 77].map((x) => <rect key={x} x={x} y="7" width="13" height="7" rx="1" className="fill-foreground/15" />)}
      <path d="M95 7h9q2 0 2 2v7H95z" className="fill-foreground/30" />
      <path d={`M${2 + 106 * mark} 15v15`} strokeWidth="1.5" className="stroke-foreground" />
      <circle cx="24" cy="29" r="5" strokeWidth="2" className="fill-foreground/80 stroke-background" /><circle cx="86" cy="29" r="5" strokeWidth="2" className="fill-foreground/80 stroke-background" />
    </svg>
  );
}

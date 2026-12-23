'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { LightbulbIcon, SnowflakeIcon } from '@/components/ui/icons';
import { RangeSlider } from '@/components/ui/range-slider';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';

// An office tower cut open. The hour moves; people come and go, lights and cooling follow their timers, and whatever runs for nobody stands out.
type Floor = { n: string; who: string; cap: number; from: number; to: number; dip?: number };
type Timer = { light: [number, number]; cool: [number, number] };
const LIGHT = 11; // kW of light on one floor
const COOL = 26; // kW of cooling on one floor
const PRICE = 9.2; // ₹ per kWh
const FLOORS: Floor[] = [
  { n: '11', who: 'Mehta & Rao, law', cap: 84, from: 9, to: 21 }, { n: '10', who: 'Lotus Studio', cap: 60, from: 10, to: 20 }, { n: '9', who: 'Being fitted out', cap: 0, from: 0, to: 0 },
  { n: '8', who: 'Fernway Software', cap: 130, from: 9, to: 19 }, { n: '7', who: 'Fernway Software', cap: 124, from: 9, to: 19 }, { n: '6', who: 'Tarang Insurance', cap: 146, from: 9, to: 18 },
  { n: '5', who: 'Tarang Insurance', cap: 138, from: 9, to: 18 }, { n: '4', who: 'City Clinic', cap: 52, from: 8, to: 17 }, { n: '3', who: 'Pulse Gym', cap: 70, from: 6, to: 22, dip: 0.3 },
  { n: '2', who: 'Night desk, calls', cap: 96, from: 0, to: 24, dip: 0.8 }, { n: '1', who: 'Canteen', cap: 150, from: 8, to: 16 }, { n: 'G', who: 'Lobby', cap: 40, from: 6, to: 23, dip: 0.6 },
];
const SET: Record<string, Timer> = {
  11: { light: [8, 23], cool: [7, 22] }, 10: { light: [8, 24], cool: [8, 21] }, 9: { light: [7, 19], cool: [9, 18] }, 8: { light: [7, 24], cool: [6, 22] }, 7: { light: [7, 21], cool: [6, 20] }, 6: { light: [7, 22], cool: [6, 21] },
  5: { light: [7, 20], cool: [6, 20] }, 4: { light: [7, 19], cool: [7, 19] }, 3: { light: [5, 23], cool: [5, 23] }, 2: { light: [0, 24], cool: [0, 24] }, 1: { light: [6, 22], cool: [7, 19] }, G: { light: [0, 24], cool: [5, 24] },
};
/** People on a floor during an hour: they arrive over two hours, thin out at lunch and leave over the last two. */
export function people(f: Floor, h: number) {
  if (h < f.from || h >= f.to) return 0;
  const edge = f.from === 0 && f.to === 24 ? 1 : Math.min(1, (h - f.from + 0.6) / 2, (f.to - h) / 2.5);
  const mid = f.dip !== undefined ? (h >= 9 && h < 18 ? (f.dip < 0.5 ? f.dip : 1) : f.dip < 0.5 ? 1 : f.dip * 0.5) : h === 13 ? 0.6 : 1;
  return Math.max(1, Math.round(f.cap * edge * mid));
}
const runs = ([a, b]: [number, number], h: number) => h >= a && h < b;
/** Hours a timer runs with nobody there. Cooling may start one hour early, so the floor is cool when people arrive. */
export const wasted = (f: Floor, t: Timer, what: keyof Timer) => Array.from({ length: 24 }, (_, h) => h).filter((h) => runs(t[what], h) && !people(f, h) && !(what === 'cool' && people(f, h + 1))).length;
export const matched = (f: Floor): Timer => (f.cap ? { light: [f.from, f.to], cool: [Math.max(0, f.from - 1), f.to] } : { light: [0, 0], cool: [0, 0] });
const use = (f: Floor, t: Timer) => (t.light[1] - t.light[0]) * LIGHT + (t.cool[1] - t.cool[0]) * COOL;
const time = (h: number) => `${String(h).padStart(2, '0')}:00`;
const rupees = (v: number) => `₹${Math.round(v).toLocaleString('en-IN')}`;

export default function TowerSection() {
  const [hour, setHour] = React.useState(21);
  const [timers, setTimers] = React.useState(SET);
  const [picked, setPicked] = React.useState('8');
  const f = FLOORS.find((x) => x.n === picked)!;
  const t = timers[picked]!;
  const rows = FLOORS.map((x) => { const set = timers[x.n]!; const n = people(x, hour); const lit = runs(set.light, hour), cool = runs(set.cool, hour); return { ...x, now: n, lit, cool, idle: !n && lit, chilled: !n && cool && !people(x, hour + 1) }; });
  const idle = rows.filter((r) => r.idle).length;
  const day = FLOORS.reduce((s, x) => s + use(x, timers[x.n]!), 0);
  const was = FLOORS.reduce((s, x) => s + use(x, SET[x.n]!), 0);
  const waste = FLOORS.reduce((s, x) => s + wasted(x, timers[x.n]!, 'light') * LIGHT + wasted(x, timers[x.n]!, 'cool') * COOL, 0);
  const kw = rows.reduce((s, r) => s + (r.lit ? LIGHT : 0) + (r.cool ? COOL : 0), 0);
  const inside = rows.reduce((s, r) => s + r.now, 0);
  const cooled = rows.filter((r) => r.cool).length;
  const lift = FLOORS[(hour * 5) % FLOORS.length]!.n;
  const set = (what: keyof Timer, v: [number, number]) => setTimers((x) => ({ ...x, [picked]: { ...x[picked]!, [what]: v } }));
  const lost = wasted(f, t, 'light'), lostCool = wasted(f, t, 'cool');

  return (
    <div className="overflow-hidden rounded-2xl border bg-background text-left text-foreground [--lamp:#f2c14e]">
      <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 px-5 py-5 sm:px-6">
        <div>
          <p className="text-[13px] text-muted-foreground">Harbour House, Tuesday 13 January</p>
          <h1 className="mt-1 text-2xl font-semibold leading-tight tracking-tight">At {time(hour)}, {idle ? `${idle} ${idle === 1 ? 'floor is' : 'floors are'} lit for nobody` : 'every lit floor has people on it'}</h1>
          <p className="mt-1 text-[13px] tabular-nums text-muted-foreground">{inside.toLocaleString('en-IN')} people inside, {kw} kW of light and cooling</p>
        </div>
        <Button disabled={!waste} onClick={() => setTimers(Object.fromEntries(FLOORS.map((x) => [x.n, matched(x)])))}>Match every floor to its people</Button>
      </header>

      <div className="grid border-t lg:grid-cols-[minmax(0,1fr)_23rem]">
        <div className="min-w-0 bg-muted px-3 pb-5 pt-6 sm:px-8">
          {/* roof plant: one fan for every three cooled floors */}
          <div aria-hidden className="ms-[2.25rem] flex items-end gap-2 px-6 sm:ms-[11.25rem]">
            {[0, 1, 2, 3].map((i) => <svg key={i} viewBox="0 0 44 26" className="w-11"><path d="M2 8h40v18H2z" className="fill-background stroke-foreground/50" /><circle cx="22" cy="17" r="6" className={cn('stroke-foreground/50', cooled > i * 3 ? 'fill-info/50' : 'fill-background')} /><path d="M10 8V3h24v5" fill="none" className="stroke-foreground/50" /></svg>)}
            <svg viewBox="0 0 30 40" className="ms-auto w-7"><path d="M15 40V4M9 14h12M11 8h8" fill="none" className="stroke-foreground/50" /></svg>
          </div>
          <ul aria-label="Floors" className="border-x-2 border-transparent">
            {rows.map((r, k) => (
              <li key={r.n}>
                <button
                  type="button" aria-pressed={picked === r.n} onClick={() => setPicked(r.n)}
                  aria-label={`Floor ${r.n}, ${r.who}, ${r.now} people, lights ${r.lit ? 'on' : 'off'}, cooling ${r.cool ? 'on' : 'off'}${r.idle ? ', lit for nobody' : ''}`}
                  className="group grid w-full grid-cols-[2rem_minmax(0,1fr)] items-stretch text-left outline-none sm:grid-cols-[2rem_9rem_minmax(0,1fr)]"
                >
                  <span className={cn('grid place-items-center text-xs tabular-nums', picked === r.n ? 'font-semibold text-primary' : 'text-muted-foreground')}>{r.n}</span>
                  <span className={cn('hidden min-w-0 self-center truncate pe-3 text-[13px] sm:block', picked === r.n ? 'font-semibold' : 'group-hover:underline')}>{r.who}</span>
                  <span className={cn('relative flex h-10 items-stretch border-x-2 border-b-2 border-foreground/70 bg-background transition-shadow duration-(--dur-fast) group-focus-visible:ring-2 group-focus-visible:ring-ring', !k && 'h-[2.625rem] border-t-2', picked === r.n && 'z-10 ring-2 ring-primary')}>
                    {Array.from({ length: 13 }, (_, i) => i === 6 ? (
                      <span key={i} className="flex w-6 shrink-0 items-end justify-center border-x border-foreground/50 bg-foreground/15 sm:w-7"><span className={cn('w-4', lift === r.n ? 'h-7 bg-foreground/70' : 'h-0')} /></span>
                    ) : (
                      <span key={i} className={cn('flex min-w-0 flex-1 items-end justify-center gap-px border-e border-foreground/15 transition-colors duration-(--dur-slow) last:border-e-0 motion-reduce:transition-none', r.lit ? (r.idle ? 'bg-(--lamp)' : 'bg-(--lamp)/25') : 'bg-foreground/12')}>
                        {Array.from({ length: Math.min(3, Math.ceil(Math.max(0, r.now / 4 - SEATS[i > 6 ? i - 1 : i]!) / 12)) }, (_, k) => <Person key={k} />)}
                      </span>
                    ))}
                    {r.idle && <span className="absolute end-1.5 top-1/2 -translate-y-1/2 rounded-sm bg-foreground px-1.5 py-0.5 text-[11px] font-medium text-background">Lit, nobody in</span>}
                    {r.cool && <SnowflakeIcon aria-hidden className={cn('absolute start-1 top-1 size-3', r.idle ? 'text-black' : 'text-info')} />}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <div aria-hidden className="ms-[2rem] grid grid-cols-8 gap-1.5 border-x-2 border-b-2 border-foreground/70 bg-foreground/15 px-3 py-1.5 sm:ms-[11rem]">{Array.from({ length: 8 }, (_, i) => <svg key={i} viewBox="0 0 40 18" className={cn('w-full max-w-12 text-foreground/70', i >= Math.ceil(inside / 130) && 'invisible')}><path d="M2 12l5-6h16l7 5 8 1v4H2z" fill="currentColor" /><circle cx="10" cy="16" r="2" fill="currentColor" /><circle cx="30" cy="16" r="2" fill="currentColor" /></svg>)}</div>

          <div className="ms-[2rem] mt-6 sm:ms-[11rem]">
            <label className="block"><span className="flex items-baseline justify-between text-[13px]"><span className="font-medium">Time of day</span><span className="tabular-nums text-muted-foreground">{time(hour)}</span></span>
              <Slider min={0} max={23} value={hour} onValueChange={setHour} showValue={false} aria-valuetext={`${time(hour)}, ${inside} people inside, ${idle} floors lit for nobody`} className="mt-1 pt-0" /></label>
            <div aria-hidden className="flex justify-between text-[11px] tabular-nums text-muted-foreground"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>23:00</span></div>
          </div>
        </div>

        <aside className="flex flex-col divide-y border-t lg:border-s lg:border-t-0">
          <section aria-labelledby="ts-floor" className="p-5 sm:p-6">
            <p className="text-[13px] text-muted-foreground">Floor {f.n}</p>
            <h2 id="ts-floor" className="text-lg font-semibold tracking-tight">{f.who}</h2>
            <div role="img" aria-label={f.cap ? `People through the day, from ${time(f.from)} to ${time(f.to)}, at most ${f.cap}` : 'Nobody works here yet'} className="mt-4 flex h-20 items-end gap-px border-b">
              {Array.from({ length: 24 }, (_, h) => <span key={h} title={`${time(h)}, ${people(f, h)} people`} className={cn('flex-1 rounded-t-[1px]', h === hour ? 'bg-primary' : 'bg-foreground/25')} style={{ height: `${(people(f, h) / Math.max(1, f.cap)) * 100}%` }} />)}
            </div>
            <p className="mt-1.5 text-xs text-muted-foreground">{f.cap ? `First in at ${time(f.from)}, last out at ${time(f.to)}` : 'Nobody works here yet'}</p>
            {(['light', 'cool'] as const).map((k) => (
              <div key={k} role="group" aria-label={k === 'light' ? 'Lights on' : 'Cooling on'} className="mt-5">
                <p className="flex items-center gap-2 text-[13px] font-medium">{k === 'light' ? <LightbulbIcon className="size-4" /> : <SnowflakeIcon className="size-4" />}{k === 'light' ? 'Lights on' : 'Cooling on'}<span className={cn('ms-auto text-xs font-normal', (k === 'light' ? lost : lostCool) ? 'text-destructive' : 'text-muted-foreground')}>{(k === 'light' ? lost : lostCool) ? `${k === 'light' ? lost : lostCool} hours for nobody` : 'No hour wasted'}</span></p>
                <RangeSlider min={0} max={24} value={t[k]} onValueChange={(v) => set(k, v)} format={time} className="-mt-3" />
              </div>
            ))}
            <Button variant="outline" size="sm" className="mt-4" disabled={!lost && !lostCool} onClick={() => setTimers((x) => ({ ...x, [picked]: matched(f) }))}>Match this floor</Button>
          </section>
          <section aria-labelledby="ts-day" className="p-5 sm:p-6">
            <h2 id="ts-day" className="text-sm font-semibold">The whole day</h2>
            <p className="mt-1 text-3xl font-semibold tracking-tight tabular-nums">{day.toLocaleString('en-IN')} kWh</p>
            <p role="status" className="mt-1 text-[13px] text-muted-foreground">{waste ? <><span className="text-foreground">{Math.round((waste / day) * 100)}% of it runs for nobody,</span> which costs {rupees(waste * PRICE)} a day.</> : 'None of it runs for nobody.'}</p>
            {day !== was && <p className="mt-3 flex flex-wrap items-center gap-x-3 text-[13px]"><span className="font-medium">{day < was ? `Saves ${rupees((was - day) * PRICE)} a day` : `Costs ${rupees((day - was) * PRICE)} more a day`}</span><Button variant="ghost" size="sm" onClick={() => setTimers(SET)}>Undo all</Button></p>}
          </section>
        </aside>
      </div>
    </div>
  );
}

// which bay fills first, so a few people are not all by one wall
const SEATS = [5, 0, 8, 3, 11, 6, 1, 9, 4, 7, 2, 10];
const Person = () => <svg viewBox="0 0 8 20" aria-hidden className="h-5 w-2 shrink-0 text-foreground/80"><circle cx="4" cy="3.5" r="2.5" fill="currentColor" /><path d="M1 20V10q0-3 3-3t3 3v10z" fill="currentColor" /></svg>;

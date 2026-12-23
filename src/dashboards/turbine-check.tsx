'use client';

import * as React from 'react';
import { AnnotatedFigure, type FigurePoint } from '@/components/ui/annotated-figure';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// One wind turbine, cut open. A repair needs the wind to stay under the climbing limit for every hour it takes, in daylight; until then the turbine runs at reduced power, and that has a price.
const HOURS = 120; // five days
const NOW = 8; // Monday, 08:00
const LIMIT = 12; // metres a second: nobody climbs above this
const FULL = 4200; // kW at full power
const PRICE = 3.4; // ₹ per kWh
const SLOWED = 0.55; // share of its power it may make while the gearbox runs hot
const DAYS = ['Mon 12', 'Tue 13', 'Wed 14', 'Thu 15', 'Fri 16'];
const wind = (h: number) => Math.max(2.4, 10.6 + 4.6 * Math.sin(h / 15 + 0.3) + 2.2 * Math.sin(h / 5.3 + 1) + 1.1 * Math.sin(h / 2.1));
const WIND = Array.from({ length: HOURS }, (_, h) => wind(h));
const power = (v: number) => (v < 3 || v > 25 ? 0 : v >= 13 ? FULL : FULL * ((v - 3) / 10) ** 2.2);
const light = (h: number) => h % 24 >= 7 && h % 24 < 18;

type Part = FigurePoint & { reading: string; says: string; hours: number; crew: number; steps: string[] };
const PARTS: Part[] = [
  { id: 'pitch', x: 92, y: 116, side: 'left', label: 'Blade pitch', note: '3.1° on all three', reading: '3.1°', says: 'All three blades turn together, within a tenth of a degree.', hours: 3, crew: 2, steps: ['Lock the rotor', 'Grease the three pitch bearings', 'Turn each blade through its range'] },
  { id: 'bearing', x: 214, y: 172, side: 'left', label: 'Main bearing', note: '46 °C', reading: '46 °C', says: 'Normal for this wind. The alarm is at 70\u00a0°C.', hours: 4, crew: 2, steps: ['Lock the rotor', 'Draw a grease sample', 'Refill the seal'] },
  { id: 'gearbox', x: 300, y: 117, side: 'right', label: 'Gearbox', state: 'Running hot', note: '78 °C', tone: 'destructive', reading: '78 °C', says: 'Up 11 degrees in nine days. It stops itself at 85\u00a0°C, so the turbine is held to 55 percent power.', hours: 6, crew: 3, steps: ['Lock the rotor and drain the oil', 'Change the bearing on the fast shaft', 'Fill, then run slowly for an hour'] },
  { id: 'generator', x: 508, y: 168, label: 'Generator', note: '61 °C', reading: '61 °C', says: 'Cooler than usual, because the turbine is slowed.', hours: 5, crew: 2, steps: ['Cut the power', 'Clean the slip rings', 'Measure the insulation'] },
  { id: 'mast', x: 596, y: 58, label: 'Wind mast', note: 'Matches turbine 13', reading: '8.4 m/s', says: 'Within 0.2 metres a second of the turbine next to it.', hours: 1, crew: 1, steps: ['Clean the sensor', 'Compare it with a hand meter'] },
  { id: 'yaw', x: 362, y: 262, label: 'Yaw drive', state: 'Grease due', note: 'by 30 Jan', tone: 'warning', reading: '4 motors', says: 'Turns freely. The ring is due for grease this month, so it can wait for the next climb.', hours: 2, crew: 2, steps: ['Set the yaw brake', 'Grease the ring', 'Turn the nacelle once each way'] },
];
const clock = (h: number) => `${DAYS[Math.floor(h / 24)]?.slice(0, 3) ?? 'Sat'} ${String(h % 24).padStart(2, '0')}:00`;
const rupees = (v: number) => `₹${Math.round(v).toLocaleString('en-IN')}`;

/** What stops a repair of `len` hours from starting at `h`, or undefined when it is safe. */
export function blocked(h: number, len: number): string | undefined {
  for (let i = h; i < h + len; i++) {
    if (!light(i)) return i === h ? 'It would start in the dark.' : 'It would run into the dark.';
    if (WIND[i]! >= LIMIT) return `Wind reaches ${WIND[i]!.toFixed(0)} m/s at ${clock(i).slice(4)}, too strong to climb.`;
  }
}
/** Money lost by starting at `h`: reduced power until then, no power during the work. */
export const lost = (h: number, len: number) => WIND.reduce((t, v, i) => t + (i < NOW ? 0 : power(v)) * PRICE * (i < h ? 1 - SLOWED : i < h + len ? 1 : 0), 0);
export const safeStarts = (len: number) => WIND.map((_, h) => h).filter((h) => h >= NOW && h + len <= HOURS && !blocked(h, len));

/** The start that loses least; within a thousand rupees, the earlier one. */
const cheapest = (len: number) => safeStarts(len).sort((a, b) => Math.round((lost(a, len) - lost(b, len)) / 1000) || a - b)[0]!;

export default function TurbineCheck() {
  const [id, setId] = React.useState('gearbox');
  const part = PARTS.find((p) => p.id === id)!;
  const starts = React.useMemo(() => safeStarts(part.hours), [part.hours]);
  const best = cheapest(part.hours);
  const [start, setStart] = React.useState(best);
  const [booked, setBooked] = React.useState<{ id: string; at: number }>();
  const why = blocked(start, part.hours);
  const hot = id === 'gearbox';
  const pick = (next: string) => { const p = PARTS.find((x) => x.id === next)!; setId(next); setStart(cheapest(p.hours)); };
  const mine = booked?.id === id && booked.at === start;
  const top = 20;

  return (
    <div className="overflow-hidden rounded-2xl border bg-background text-left text-foreground">
      <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3 px-5 pb-4 pt-5 sm:px-6">
        <div>
          <p className="text-[13px] text-muted-foreground">Turbine 14, Monday 12 January, 08:00. 8.4 m/s from the west</p>
          <h1 className="mt-1 text-2xl font-semibold leading-tight tracking-tight">The gearbox is running hot. The first safe climb is {clock(safeStarts(6)[0]!)}.</h1>
        </div>
        <p className="text-[13px] text-muted-foreground"><span className="font-semibold tabular-nums text-foreground">{(power(8.4) * SLOWED / 1000).toFixed(1)} MW</span> now, held at 55 percent</p>
      </header>

      <div className="grid border-y lg:grid-cols-[minmax(0,1fr)_21rem]">
        <div className="bg-muted p-4 sm:p-6">
          <AnnotatedFigure label="Inside turbine 14" width={680} height={330} points={PARTS} value={id} onValueChange={pick} column={150}><Nacelle hot={id} /></AnnotatedFigure>
        </div>
        <section aria-labelledby="tc-part" className="flex flex-col gap-4 border-t p-5 sm:p-6 lg:border-s lg:border-t-0">
          <div>
            <h2 id="tc-part" className="text-sm font-semibold">{part.label}</h2>
            <p className="mt-1 text-3xl font-semibold tracking-tight tabular-nums">{part.reading}</p>
            <p className="mt-2 text-[13px] text-muted-foreground">{part.says}</p>
          </div>
          <div className="border-t pt-4">
            <h3 className="text-[13px] font-medium">The work, {part.hours} {part.hours === 1 ? 'hour' : 'hours'} for {part.crew} {part.crew === 1 ? 'person' : 'people'}</h3>
            <ol className="mt-2 grid gap-1.5 text-[13px] text-muted-foreground">{part.steps.map((s, i) => <li key={s} className="flex gap-2.5"><span className="tabular-nums">{i + 1}</span>{s}</li>)}</ol>
          </div>
        </section>
      </div>

      <section aria-labelledby="tc-when" className="p-5 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <div className="min-w-0">
            <h2 id="tc-when" className="text-lg font-semibold tracking-tight">{clock(start)} to {String((start + part.hours) % 24).padStart(2, '0')}:00</h2>
            <p role="status" className={cn('mt-0.5 text-[13px]', why ? 'text-destructive' : 'text-muted-foreground')}>{why ?? <>Calm enough to climb. {hot ? `Waiting until then and stopping for the work loses ${rupees(lost(start, part.hours))} of power.` : `The stop loses ${rupees(lost(start, part.hours) - lost(NOW, 0))} of power.`}</>}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" disabled={start === best} onClick={() => setStart(best)}>Cheapest safe time</Button>
            <Button disabled={!!why || mine} onClick={() => setBooked({ id, at: start })}>{mine ? `Crew booked for ${clock(start)}` : `Book ${part.crew} ${part.crew === 1 ? 'person' : 'people'}`}</Button>
          </div>
        </div>

        <div className="mt-5">
          <div className="relative rounded-sm has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-background">
            <div aria-hidden className="relative flex h-32 items-end sm:gap-px">
              {WIND.map((v, h) => {
                const mineToo = h >= start && h < start + part.hours;
                return <span key={h} className={cn('flex-1 rounded-t-[1px] transition-colors duration-(--dur-fast)', mineToo ? (blocked(h, 1) ? 'bg-destructive' : 'bg-primary') : v >= LIMIT ? 'bg-foreground/45' : light(h) ? 'bg-primary/30' : 'bg-foreground/12')} style={{ height: `${(v / top) * 100}%` }} />;
              })}
              <span className="absolute inset-x-0 border-t border-dashed border-destructive" style={{ bottom: `${(LIMIT / top) * 100}%` }} />
              <span className="absolute -inset-y-1 rounded-sm border-2 border-primary" style={{ insetInlineStart: `${(start / HOURS) * 100}%`, width: `${(part.hours / HOURS) * 100}%` }} />
            </div>
            <input type="range" min={0} max={HOURS - part.hours} value={start} onChange={(e) => setStart(+e.target.value)} aria-label="Start of the work" aria-valuetext={`${clock(start)}. ${why ?? 'Safe to climb'}`} className="absolute inset-x-0 top-0 h-32 w-full cursor-ew-resize opacity-0" />
            <div aria-hidden className="mt-1.5 grid grid-cols-5 text-[11px] text-muted-foreground">{DAYS.map((d) => <span key={d} className="border-s ps-1.5">{d}</span>)}</div>
          </div>
        </div>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-muted-foreground">
          {[['bg-primary/30', 'Daylight and calm'], ['bg-foreground/12', 'Dark'], ['bg-foreground/45', 'Too windy'], ['bg-primary', 'The work']].map(([c, t]) => <li key={t} className="flex items-center gap-2"><span aria-hidden className={cn('size-2.5 rounded-[2px]', c)} />{t}</li>)}
          <li className="flex items-center gap-2"><span aria-hidden className="w-4 border-t border-dashed border-destructive" />No climbing above {LIMIT} m/s</li>
        </ul>
        <div className="mt-5 flex flex-wrap items-baseline gap-x-6 gap-y-2 border-t pt-4 text-[13px]">
          <span className="font-medium">Safe start times</span>
          {[...new Map(starts.map((h) => [Math.floor(h / 24), h]).reverse() as [number, number][])].reverse().map(([d, h]) => (
            <button key={d} type="button" aria-pressed={Math.floor(start / 24) === d && !why} onClick={() => setStart(h)} className="rounded-sm tabular-nums text-muted-foreground underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-ring aria-pressed:font-medium aria-pressed:text-foreground">{clock(h)} <span className="text-xs">loses {rupees(lost(h, part.hours) - (hot ? 0 : lost(NOW, 0)))}</span></button>
          ))}
        </div>
      </section>
    </div>
  );
}

/** The nacelle from the side with its cover taken off. The chosen part is drawn in the accent colour. */
function Nacelle({ hot }: { hot: string }) {
  const on = (id: string) => (hot === id ? 'fill-primary/20 stroke-primary' : 'fill-background stroke-foreground/60');
  return (
    <svg viewBox="0 0 680 330" strokeWidth={1.5} strokeLinejoin="round" strokeLinecap="round" aria-hidden>
      {/* tower and bed plate */}
      <path d="M326 276h72l10 54h-92z" className="fill-foreground/8 stroke-foreground/50" />
      <path d="M176 226h404v18H398l-14 14h-44l-14-14H176z" className="fill-foreground/15 stroke-foreground/60" />
      <path d="M320 258h84v18h-84z" className={on('yaw')} />
      {[334, 348, 362, 376, 390].map((x) => <path key={x} d={`M${x} 262v10`} className="stroke-foreground/40" />)}
      {/* cover */}
      <path d="M150 104h16V92q0-10 12-10h380q56 0 66 44l6 58q0 48-34 60h-16" fill="none" className="stroke-foreground/35" strokeDasharray="6 5" />
      {/* hub and blade roots */}
      <path d="M72 104V0M112 104V0M72 232v98M112 232v98" className="stroke-foreground/50" fill="none" />
      <path d="M72 104V0h40v104zM72 232v98h40v-98z" className="fill-foreground/8 stroke-none" />
      <path d="M134 108v120H78q-54-14-54-60t54-60z" className="fill-foreground/12 stroke-foreground/60" />
      <path d="M66 100h52v22H66zM66 214h52v22H66z" className={on('pitch')} />
      {/* main shaft, bearing */}
      <path d="M134 150h110v36H134z" className="fill-background stroke-foreground/60" />
      <path d="M134 162h110M134 174h110" className="stroke-foreground/25" />
      <path d="M194 128h40v98h-40z" className={on('bearing')} />
      {[142, 168, 194].map((y) => <circle key={y} cx="214" cy={y} r="8" className="fill-background stroke-foreground/50" />)}
      {/* gearbox: a big first stage and a narrower second one */}
      <path d="M244 118l14-10h70l14 14v104h-98z" className={on('gearbox')} />
      <path d="M342 134h44v78h-44z" className={on('gearbox')} />
      <circle cx="292" cy="168" r="38" fill="none" className="stroke-foreground/35" /><circle cx="292" cy="168" r="15" fill="none" className="stroke-foreground/35" />
      <path d="M292 130v23M292 183v23M254 168h23M307 168h23M352 146h24M352 158h24M352 190h24M352 202h24" className="stroke-foreground/35" />
      {/* brake and fast shaft */}
      <path d="M386 164h62v10h-62z" className="fill-background stroke-foreground/60" /><path d="M404 142h8v54h-8z" className="fill-foreground/25 stroke-foreground/60" />
      {/* generator with cooling ribs */}
      <path d="M448 124h104q12 0 12 12v68q0 12-12 12H448z" className={on('generator')} />
      {[462, 476, 490, 524, 538].map((x) => <path key={x} d={`M${x} 134v70`} className="stroke-foreground/30" />)}
      <path d="M462 216v10M544 216v10M264 226v-2M322 226v-2" className="stroke-foreground/60" />
      {/* cooler and mast */}
      <path d="M470 82V58h70v24M482 58v24M494 58v24M506 58v24M518 58v24M530 58v24" fill="none" className="stroke-foreground/50" />
      <path d="M596 100V58M580 58h32M580 50v14M612 58l10-7v14z" className={on('mast')} />
    </svg>
  );
}

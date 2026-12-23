'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { CheckIcon, FlameIcon, PlugIcon, SnowflakeIcon } from '@/components/ui/icons';
import { cn } from '@/lib/utils';

// A freight train from the side, to scale. Each wagon holds three short boxes, or one long and one short. Four rules decide where a box may go, and the train says which one stops you.
type Kind = 'dry' | 'cold' | 'danger';
type Box = { id: string; long?: boolean; t: number; kind: Kind; what: string; to: string };
type Wagon = { id: number; power: boolean };
/** box id to its wagon and first slot */
export type Load = Record<string, { w: number; s: number }>;
const WAGONS: Wagon[] = [1, 2, 3, 4, 5, 6, 7, 8].map((id) => ({ id, power: [2, 3, 6].includes(id) }));
const PER_WAGON = 62; // tonnes on one wagon
const TRAIN = 360; // tonnes the engine may pull up the hill at Kasara
const BOXES: Box[] = [
  { id: 'K 4471', long: true, t: 26, kind: 'dry', what: 'Tiles', to: 'Pune' }, { id: 'K 4480', t: 21, kind: 'dry', what: 'Cement', to: 'Pune' },
  { id: 'R 1102', long: true, t: 28, kind: 'cold', what: 'Fish, −18 °C', to: 'Nagpur' }, { id: 'K 4519', t: 12, kind: 'dry', what: 'Furniture', to: 'Pune' },
  { id: 'K 4522', long: true, t: 24, kind: 'dry', what: 'Paper', to: 'Nagpur' }, { id: 'D 0308', t: 19, kind: 'danger', what: 'Paint thinner', to: 'Nagpur' },
  { id: 'K 4530', long: true, t: 22, kind: 'dry', what: 'Cloth', to: 'Nagpur' }, { id: 'K 4538', t: 24, kind: 'dry', what: 'Steel coil', to: 'Pune' },
  { id: 'R 1117', long: true, t: 27, kind: 'cold', what: 'Vaccines, 4 °C', to: 'Nagpur' }, { id: 'R 1120', t: 17, kind: 'cold', what: 'Butter, 2 °C', to: 'Pune' },
  { id: 'D 0311', t: 18, kind: 'danger', what: 'Batteries', to: 'Pune' }, { id: 'K 4544', long: true, t: 25, kind: 'dry', what: 'Car parts', to: 'Nagpur' },
  { id: 'K 4551', t: 9, kind: 'dry', what: 'Toys', to: 'Pune' }, { id: 'K 4560', long: true, t: 29, kind: 'dry', what: 'Rice', to: 'Nagpur' },
];
const START: Load = { 'K 4471': { w: 1, s: 0 }, 'K 4480': { w: 1, s: 2 }, 'R 1102': { w: 2, s: 0 }, 'K 4519': { w: 2, s: 2 }, 'K 4522': { w: 4, s: 0 }, 'D 0308': { w: 4, s: 2 }, 'K 4530': { w: 7, s: 0 } };
const byId = new Map(BOXES.map((b) => [b.id, b]));
const size = (b: Box) => (b.long ? 2 : 1);
const on = (load: Load, w: number) => Object.entries(load).filter(([, p]) => p.w === w).map(([id, p]) => ({ box: byId.get(id)!, s: p.s }));
const weight = (load: Load, w?: number) => Object.entries(load).reduce((t, [id, p]) => t + (w === undefined || p.w === w ? byId.get(id)!.t : 0), 0);

/** Why a box may not stand on a wagon at a slot, in the words of the yard. Undefined when it may. */
export function refuse(load: Load, box: Box, w: number, s: number): string | undefined {
  const { [box.id]: _, ...rest } = load;
  const taken = new Set(on(rest, w).flatMap(({ box: b, s: at }) => Array.from({ length: size(b) }, (_, i) => at + i)));
  if (s + size(box) > 3 || Array.from({ length: size(box) }, (_, i) => s + i).some((i) => taken.has(i))) return 'No room';
  if (weight(rest, w) + box.t > PER_WAGON) return `${weight(rest, w) + box.t - PER_WAGON} t too heavy`;
  if (box.kind === 'cold' && !WAGONS[w - 1]!.power) return 'No socket';
  if (box.kind === 'danger' && w === 1) return 'Too near the engine';
  if (box.kind === 'danger' && Object.entries(rest).some(([id, p]) => byId.get(id)!.kind === 'danger' && Math.abs(p.w - w) < 2)) return 'Too near other dangerous goods';
  if (weight(rest) + box.t > TRAIN) return 'Train too heavy';
}
const fits = (load: Load, box: Box) => WAGONS.flatMap((w) => [0, 1, 2].filter((s) => !refuse(load, box, w.id, s)).map((s) => ({ w: w.id, s })));
/** Loads what is left: cold and dangerous boxes first, as they have the fewest places, then the heaviest. ponytail: greedy; it does not move boxes that already stand. */
export function loadRest(load: Load): Load {
  const rank = { cold: 0, danger: 1, dry: 2 };
  return BOXES.filter((b) => !load[b.id]).sort((a, b) => rank[a.kind] - rank[b.kind] || size(b) - size(a) || b.t - a.t).reduce((l, b) => {
    // a dry box takes a wagon without a socket when it can, and the tightest space first
    const spot = fits(l, b).sort((x, y) => (b.kind === 'dry' ? +WAGONS[x.w - 1]!.power - +WAGONS[y.w - 1]!.power : 0) || on(l, y.w).length - on(l, x.w).length || x.w - y.w || x.s - y.s)[0];
    return spot ? { ...l, [b.id]: spot } : l;
  }, load);
}

const LOOK: Record<Kind, { word: string; Icon?: typeof FlameIcon; box: string }> = {
  dry: { word: 'Dry', box: 'bg-foreground/12 border-foreground/35' },
  cold: { word: 'Cold', Icon: SnowflakeIcon, box: 'bg-info/20 border-info' },
  danger: { word: 'Dangerous', Icon: FlameIcon, box: 'bg-warning/25 border-warning' },
};

export default function TrainLoader() {
  const [load, setLoad] = React.useState(START);
  const [picked, setPicked] = React.useState<string>('R 1117');
  const [said, setSaid] = React.useState('');
  const box = byId.get(picked);
  const waiting = BOXES.filter((b) => !load[b.id]);
  const total = weight(load);
  const spots = box ? fits(load, box) : [];
  const spotOn = (w: number) => spots.filter((p) => p.w === w && !(load[picked]?.w === w && load[picked]?.s === p.s));
  // the slot that explains a wagon best: the first with room, otherwise the first
  const reason = (w: number) => { const all = [0, 1, 2].map((s) => refuse(load, box!, w, s)); return all.find((r) => r && r !== 'No room') ?? all[0]; };
  const put = (w: number, s: number) => {
    const next = { ...load, [picked]: { w, s } };
    setLoad(next); setSaid(`${picked} is on wagon ${w}.`);
    setPicked(BOXES.find((b) => !next[b.id])?.id ?? '');
  };
  const rest = () => {
    const next = loadRest(load);
    const left = BOXES.filter((b) => !next[b.id]);
    setLoad(next); setPicked(left[0]?.id ?? '');
    setSaid(left.length ? `${left.map((b) => b.id).join(' and ')} would not fit without moving something.` : 'Every box is on.');
  };

  return (
    <div className="overflow-hidden rounded-2xl border bg-background text-left text-foreground">
      <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 px-5 pb-5 pt-5 sm:px-6">
        <div>
          <p className="text-[13px] text-muted-foreground">Train 5512, Bhiwandi yard to Pune and Nagpur. Leaves at 14:20</p>
          <h1 className="mt-1 text-2xl font-semibold leading-tight tracking-tight">{waiting.length ? `${waiting.length} ${waiting.length === 1 ? 'box' : 'boxes'} still to load` : 'Loaded and ready to leave'}</h1>
          <p role="status" className="mt-1 min-h-5 text-[13px] text-muted-foreground">{said}</p>
        </div>
        <div className="flex flex-wrap items-center gap-5">
          <div className="w-52">
            <p className="flex justify-between text-[13px]"><span className="text-muted-foreground">Weight</span><span className="font-medium tabular-nums">{total} of {TRAIN} t</span></p>
            <div role="meter" aria-label="Weight of the train" aria-valuemin={0} aria-valuemax={TRAIN} aria-valuenow={total} className="mt-1.5 h-1.5 rounded-full bg-secondary"><div className="h-full rounded-full bg-foreground transition-[width] duration-(--dur-base) motion-reduce:transition-none" style={{ width: `${(total / TRAIN) * 100}%` }} /></div>
          </div>
          <Button onClick={rest} disabled={!waiting.length}>Load the rest</Button>
        </div>
      </header>

      <section aria-label="The train" className="border-y bg-muted px-5 pb-5 pt-8 sm:px-6">
        <ol className="grid grid-cols-2 gap-x-2 gap-y-8 sm:grid-cols-3 lg:grid-cols-[minmax(0,0.85fr)_repeat(8,minmax(0,1fr))]">
          <li className="flex flex-col justify-end max-lg:col-span-full max-lg:w-32"><Engine /><p className="mt-2 pb-[2.375rem] text-xs text-muted-foreground max-lg:pb-0">Engine 60214</p></li>
          {WAGONS.map((w) => {
            const here = on(load, w.id);
            const t = weight(load, w.id);
            const open = box ? spotOn(w.id) : [];
            const moving = load[picked]?.w === w.id;
            return (
              <li key={w.id} className="flex min-w-0 flex-col">
                <div className="relative h-16">
                  <div className="absolute inset-0 grid grid-cols-3 gap-0.5">
                    {here.map(({ box: b, s }) => {
                      const { Icon } = LOOK[b.kind];
                      return (
                        <button
                          key={b.id} type="button" aria-pressed={picked === b.id} onClick={() => setPicked(picked === b.id ? '' : b.id)} aria-label={`${b.id}, ${b.what}, ${b.t} tonnes, on wagon ${w.id}`}
                          style={{ gridColumn: `${s + 1} / span ${size(b)}`, gridRow: 1 }}
                          className={cn('relative flex min-w-0 flex-col justify-between overflow-hidden rounded-[3px] border px-1 py-1 text-left text-[11px] leading-tight outline-none transition-colors duration-(--dur-fast) hover:border-foreground focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-ring', LOOK[b.kind].box, picked === b.id && 'z-10 border-primary ring-2 ring-primary')}
                        >
                          <span className="whitespace-nowrap font-mono font-medium">{b.long ? b.id : b.id.slice(2)}</span>
                          {Icon && !b.long && <Icon className="size-3 shrink-0" />}
                          <span className="flex items-center justify-between whitespace-nowrap tabular-nums">{b.t} t{Icon && b.long && <Icon className="size-3 shrink-0" />}</span>
                        </button>
                      );
                    })}
                    {open.map((p, i) => (i === 0 || !box!.long) && (
                      <button key={`+${p.s}`} type="button" onClick={() => put(w.id, p.s)} aria-label={`Put ${picked} on wagon ${w.id}, place ${p.s + 1}`} style={{ gridColumn: `${p.s + 1} / span ${size(box!)}`, gridRow: 1 }} className="grid place-items-center rounded-[3px] border border-dashed border-primary bg-background text-[11px] font-medium text-primary outline-none transition-colors duration-(--dur-fast) hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring">{box!.long ? 'Put here' : 'Here'}</button>
                    ))}
                  </div>
                </div>
                <Bogies />
                <div className="mt-1.5 flex items-center justify-between gap-1 text-xs"><span className="flex items-center gap-1 font-medium">{w.id}{w.power && <PlugIcon className="size-3.5 text-muted-foreground" aria-label="Has a socket for cold boxes" />}</span><span className={cn('tabular-nums', t ? 'text-foreground' : 'text-muted-foreground')}>{t} t</span></div>
                <div aria-hidden className="mt-1 h-1 rounded-full bg-foreground/12"><div className="h-full rounded-full bg-foreground/60 transition-[width] duration-(--dur-base) motion-reduce:transition-none" style={{ width: `${(t / PER_WAGON) * 100}%` }} /></div>
                <p className="mt-1.5 min-h-4 text-[11px] leading-tight text-muted-foreground">{box && !open.length && !moving ? reason(w.id) : ''}</p>
              </li>
            );
          })}
        </ol>
      </section>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_21rem]">
        <section aria-labelledby="tl-yard" className="p-5 sm:p-6">
          <h2 id="tl-yard" className="text-sm font-semibold">Standing in the yard</h2>
          {waiting.length ? (
            <ul className="mt-3 divide-y border-y">
              {waiting.map((b) => {
                const n = new Set(fits(load, b).map((p) => p.w)).size;
                const { Icon, word } = LOOK[b.kind];
                return (
                  <li key={b.id}>
                    <button type="button" aria-pressed={picked === b.id} onClick={() => setPicked(b.id)} className="grid w-full grid-cols-[5.5rem_minmax(0,1fr)_auto] items-center gap-x-4 px-2 py-2.5 text-left text-[13px] outline-none transition-colors duration-(--dur-fast) hover:bg-secondary focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring aria-pressed:bg-accent sm:grid-cols-[5.5rem_minmax(0,1fr)_7rem_5rem_7rem]">
                      <span className={cn('grid h-7 place-items-center rounded-[3px] border font-mono text-[11px] font-medium', b.long ? 'w-20' : 'w-12', LOOK[b.kind].box)}>{b.id}</span>
                      <span className="min-w-0"><span className="block truncate font-medium">{b.what}</span><span className="block text-xs text-muted-foreground">to {b.to}<span className="sm:hidden">, {b.t} t</span></span></span>
                      <span className="hidden items-center gap-1.5 text-muted-foreground sm:flex">{Icon && <Icon className="size-3.5" />}{word}</span>
                      <span className="hidden text-end tabular-nums sm:block">{b.t} t</span>
                      <span className={cn('text-end text-xs', n ? 'text-muted-foreground' : 'text-destructive')}>{n ? <>fits {n}<span className="max-sm:sr-only"> {n === 1 ? 'wagon' : 'wagons'}</span></> : 'no place left'}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : <p className="mt-3 flex items-center gap-2 border-y py-4 text-[13px]"><CheckIcon className="size-4 text-success" /> Nothing is left in the yard.</p>}
        </section>

        <aside className="flex flex-col gap-5 border-t p-5 sm:p-6 lg:border-s lg:border-t-0">
          {box ? (
            <section aria-labelledby="tl-box">
              <h2 id="tl-box" className="font-mono text-sm font-semibold">{box.id}</h2>
              <p className="mt-1 text-lg font-semibold tracking-tight">{box.what}</p>
              <p className="mt-1 text-[13px] text-muted-foreground">{box.long ? '40 feet, two places' : '20 feet, one place'}. {box.t} tonnes, going to {box.to}.</p>
              <p className="mt-3 text-[13px]">{box.kind === 'cold' ? 'It needs a wagon with a socket: 2, 3 or 6.' : box.kind === 'danger' ? 'Not behind the engine, and one wagon clear of other dangerous goods.' : 'It can stand on any wagon with room.'}</p>
              {load[box.id] && <Button variant="outline" size="sm" className="mt-4" onClick={() => { const { [box.id]: _, ...l } = load; setLoad(l); setSaid(`${box.id} is back in the yard.`); }}>Take it off wagon {load[box.id]!.w}</Button>}
            </section>
          ) : <p className="text-[13px] text-muted-foreground">Pick a box to see where it may stand.</p>}
          <section aria-labelledby="tl-stop" className="border-t pt-5">
            <h2 id="tl-stop" className="text-sm font-semibold">Where they get off</h2>
            <dl className="mt-3 grid gap-2.5 text-[13px]">
              {['Pune', 'Nagpur'].map((town) => { const all = BOXES.filter((b) => b.to === town), n = all.filter((b) => load[b.id]); return <div key={town} className="flex justify-between gap-3"><dt>{town}</dt><dd className="tabular-nums text-muted-foreground">{n.length} of {all.length} boxes, {n.reduce((s, b) => s + b.t, 0)} t</dd></div>; })}
            </dl>
          </section>
          <Button variant="ghost" size="sm" className="-ms-3 self-start" onClick={() => { setLoad(START); setPicked('R 1117'); setSaid(''); }}>Start again</Button>
        </aside>
      </div>
    </div>
  );
}

const Bogies = () => (
  <svg viewBox="0 0 180 22" preserveAspectRatio="none" aria-hidden className="block h-4 w-full text-foreground/70"><path d="M0 0h180v5H0z" fill="currentColor" /><path d="M20 5h36l-6 6H26zM124 5h36l-6 6h-24z" fill="currentColor" opacity=".5" />{[28, 48, 132, 152].map((x) => <ellipse key={x} cx={x} cy="14" rx="7" ry="7" fill="currentColor" />)}</svg>
);
const Engine = () => (
  <svg viewBox="0 0 170 92" aria-hidden className="block w-full">
    <path d="M60 20l14-10 14 10M74 10H58M74 10h18" fill="none" strokeWidth="2" className="stroke-foreground/70" />
    <path d="M3 68V48q2-14 14-22h134q12 8 14 22v20z" className="fill-foreground/80" />
    <path d="M12 46q2-8 9-13h9v13zM158 46q-2-8-9-13h-9v13z" className="fill-background" />
    <path d="M40 34h14v11H40zM62 34h14v11H62zM84 34h14v11H84zM106 34h14v11h-14z" className="fill-background/45" />
    <path d="M3 54h164" strokeWidth="3" className="stroke-primary" />
    <path d="M50 20h48v6H50z" className="fill-foreground/60" /><path d="M1 68h168v5H1z" className="fill-foreground" />
    {[24, 42, 60, 110, 128, 146].map((x) => <circle key={x} cx={x} cy="81" r="8" className="fill-foreground/80" />)}
  </svg>
);

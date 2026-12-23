'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Segmented } from '@/components/ui/segmented';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';

// A family's savings as one hundred dots, one for each percent. Dots that have drifted out of place wear the colour of where they belong, and the trades that put them right are worked out in whole units.
type Holding = { id: string; name: string; fund: string; price: number; units: number; cost: number; plan: number; fresh: number; dot: string; ring: string };
const HOLDINGS: Holding[] = [
  { id: 'india', name: 'Indian shares', fund: 'Broad 500 fund', price: 248.6, units: 9660, cost: 171.2, plan: 40, fresh: 0, dot: 'bg-(--a)', ring: 'ring-(--a)' },
  { id: 'world', name: 'World shares', fund: 'All countries fund', price: 512.4, units: 1580, cost: 455, plan: 20, fresh: 640, dot: 'bg-(--b)', ring: 'ring-(--b)' },
  { id: 'bonds', name: 'Bonds', fund: 'Short bond fund', price: 1104.5, units: 832, cost: 1040, plan: 25, fresh: 0, dot: 'bg-(--c)', ring: 'ring-(--c)' },
  { id: 'gold', name: 'Gold', fund: 'Gold units', price: 6420, units: 88, cost: 5310, plan: 10, fresh: 20, dot: 'bg-(--d)', ring: 'ring-(--d)' },
];
const CASH = 214000;
const CASH_PLAN = 5;
const TAX = 0.125; // on the gain, for units held longer than a year
export type Trade = { id: string; units: number };
type Row = { id: string; name: string; value: number; plan: number };
const rowsOf = (add: number, trades: Trade[] = []): Row[] => {
  const moved = HOLDINGS.map((h) => ({ id: h.id, name: h.name, plan: h.plan, value: (h.units + (trades.find((t) => t.id === h.id)?.units ?? 0)) * h.price }));
  const spent = trades.reduce((t, x) => t + x.units * HOLDINGS.find((h) => h.id === x.id)!.price, 0);
  return [...moved, { id: 'cash', name: 'Cash', plan: CASH_PLAN, value: CASH + add - spent }];
};
const sum = (rows: Row[]) => rows.reduce((t, r) => t + r.value, 0);

/**
 * The trades that bring the plan back. New money buys first. Something is sold only when a part is outside the limits, and never units bought within the last year.
 * Units are whole, so a little cash is always left over.
 */
export function rebalance(add: number, band: number): Trade[] {
  const rows = rowsOf(add);
  const total = sum(rows);
  const drift = (id: string) => { const r = rows.find((x) => x.id === id)!; return (r.value / total) * 100 - r.plan; };
  const out: Trade[] = [];
  const wide = HOLDINGS.some((h) => Math.abs(drift(h.id)) > band);
  let cash = CASH + add - (CASH_PLAN / 100) * total;
  if (wide) for (const h of HOLDINGS) if (drift(h.id) > band) {
    const units = Math.min(h.units - h.fresh, Math.floor((h.units * h.price - (h.plan / 100) * total) / h.price));
    if (units > 0) { out.push({ id: h.id, units: -units }); cash += units * h.price; }
  }
  if (wide || add > 0) for (const h of [...HOLDINGS].sort((a, b) => drift(a.id) - drift(b.id))) {
    const units = Math.floor(Math.min(cash, (h.plan / 100) * total - h.units * h.price) / h.price);
    if (units > 0 && !out.some((t) => t.id === h.id)) { out.push({ id: h.id, units }); cash -= units * h.price; }
  }
  return out;
}
/** Whole dots that add up to one hundred: round down, then give the spare ones to the largest remainders. */
export function hundred(values: number[]): number[] {
  const total = values.reduce((a, b) => a + b, 0);
  const exact = values.map((v) => (v / total) * 100);
  const out = exact.map(Math.floor);
  exact.map((v, i) => [v - out[i]!, i] as const).sort((a, b) => b[0] - a[0]).slice(0, 100 - out.reduce((a, b) => a + b, 0)).forEach(([, i]) => out[i]!++);
  return out;
}

const money = (v: number) => (v >= 1e5 ? `₹${(v / 1e5).toFixed(1)} lakh` : `₹${Math.round(v).toLocaleString('en-IN')}`);
const LOOK = Object.fromEntries([...HOLDINGS.map((h) => [h.id, { dot: h.dot, ring: h.ring }]), ['cash', { dot: 'bg-foreground/40', ring: 'ring-foreground/40' }]]) as Record<string, { dot: string; ring: string }>;

export default function WealthReview() {
  const [add, setAdd] = React.useState(0);
  const [band, setBand] = React.useState(5);
  const [view, setView] = React.useState<'now' | 'after'>('now');
  const [lit, setLit] = React.useState('');
  const [done, setDone] = React.useState(false);
  const trades = React.useMemo(() => rebalance(add, band), [add, band]);
  const now = rowsOf(add), after = rowsOf(add, trades);
  const rows = view === 'now' ? now : after;
  const total = sum(now);
  const dots = hundred(rows.map((r) => r.value));
  const over = now.map((r) => ({ ...r, drift: (r.value / total) * 100 - r.plan }));
  const worst = over.reduce((a, b) => (Math.abs(b.drift) > Math.abs(a.drift) ? b : a));
  const wide = over.filter((r) => r.id !== 'cash' && Math.abs(r.drift) > band);
  const tax = trades.reduce((t, x) => { const h = HOLDINGS.find((y) => y.id === x.id)!; return x.units < 0 ? t - x.units * Math.max(0, h.price - h.cost) * TAX : t; }, 0);
  // surplus dots of a part, coloured by the parts that are short, biggest gap first
  const wants = rows.flatMap((r, i) => Array<string>(Math.max(0, r.plan - dots[i]!)).fill(r.id));
  const cells = rows.flatMap((r, i) => Array.from({ length: dots[i]! }, (_, k) => ({ id: r.id, name: r.name, to: k >= r.plan ? wants.shift() : undefined })));
  const change = (f: () => void) => { f(); setDone(false); };

  return (
    <div className="overflow-hidden rounded-2xl border bg-background text-left text-foreground [--a:#2563eb] [--b:#b45309] [--c:#0d9373] [--d:#a21caf] dark:[--a:#3b82f6] dark:[--b:#d97706] dark:[--c:#0d9d7a] dark:[--d:#d946ef]">
      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <section aria-label="Your savings, one dot for each percent" className="flex flex-col bg-muted p-5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-[13px] text-muted-foreground">One dot is one percent, {money(total / 100)}</p>
            <Segmented value={view} onValueChange={setView} options={[{ value: 'now', label: 'Today' }, { value: 'after', label: 'After the trades' }]} />
          </div>
          <div role="img" aria-label={rows.map((r, i) => `${r.name} ${dots[i]} percent, plan ${r.plan}`).join('; ')} className="mx-auto my-auto grid w-full max-w-[29rem] grid-flow-col grid-cols-10 grid-rows-10 gap-1.5 py-6 sm:gap-2.5">
            {cells.map((c, i) => (
              <span key={i} title={c.to ? `${c.name}, should be ${rows.find((r) => r.id === c.to)!.name.toLowerCase()}` : c.name} onPointerEnter={() => setLit(c.id)} onPointerLeave={() => setLit('')} className={cn('aspect-square rounded-full transition-[background-color,opacity,box-shadow] duration-(--dur-slow) motion-reduce:transition-none', LOOK[c.id]!.dot, c.to && cn('scale-[.62] ring-[5px] ring-offset-[3px] ring-offset-muted sm:ring-[7px]', LOOK[c.to]!.ring), lit && lit !== c.id && 'opacity-25')} />
            ))}
          </div>
          <p className="text-[13px] text-muted-foreground">{view === 'after' ? (trades.length ? 'What is left out of place is less than one dot, or units too new to sell.' : 'Nothing changes: every part is inside your limits.') : cells.some((c) => c.to) ? 'A dot in a ring has drifted. The ring shows where the plan wants it.' : 'Every dot is where the plan wants it.'}</p>
        </section>

        <div className="flex flex-col divide-y">
          <header className="p-5 sm:p-8 sm:pb-6">
            <p className="text-[13px] text-muted-foreground">Savings of the Desai family, reviewed 12 January</p>
            <h1 className="mt-1 text-2xl font-semibold leading-tight tracking-tight">{money(total)}. {wide.length ? `${worst.name} ${`${worst.id === 'gold' || worst.id === 'cash' ? 'has' : 'have'} ${worst.drift > 0 ? 'grown' : 'shrunk'}`} ${Math.abs(worst.drift).toFixed(0)} points past the plan.` : 'Every part is inside your limits.'}</h1>
          </header>

          <section aria-labelledby="wr-parts" className="p-5 sm:px-8 sm:py-6">
            <h2 id="wr-parts" className="sr-only">Parts</h2>
            <ul className="grid gap-1">
              {rows.map((r) => {
                const pct = (r.value / total) * 100;
                const off = pct - r.plan;
                const out = r.id !== 'cash' && Math.abs(off) > band;
                return (
                  <li key={r.id} onPointerEnter={() => setLit(r.id)} onPointerLeave={() => setLit('')} className="grid grid-cols-[minmax(0,1fr)_3rem] items-center gap-x-4 gap-y-1 rounded-md py-1.5 sm:grid-cols-[8.5rem_minmax(0,1fr)_3rem_6.5rem]">
                    <span className="flex items-center gap-2 text-[13px] font-medium"><span aria-hidden className={cn('size-2.5 shrink-0 rounded-full', LOOK[r.id]!.dot)} />{r.name}</span>
                    <span aria-hidden className="relative h-5 max-sm:order-3 max-sm:col-span-2"><span className="absolute inset-x-0 top-1/2 border-t" /><span className="absolute inset-y-1 rounded-[2px] bg-foreground/10" style={{ insetInlineStart: `${(Math.max(0, r.plan - band) / 60) * 100}%`, width: `${((r.plan + band - Math.max(0, r.plan - band)) / 60) * 100}%` }} /><span className="absolute inset-y-0 w-px bg-foreground/60" style={{ insetInlineStart: `${(r.plan / 60) * 100}%` }} /><span className={cn('absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-background transition-[inset-inline-start] duration-(--dur-slow) motion-reduce:transition-none', LOOK[r.id]!.dot)} style={{ insetInlineStart: `${Math.min(100, (pct / 60) * 100)}%` }} /></span>
                    <span className="text-end text-sm font-semibold tabular-nums">{pct.toFixed(0)}%</span>
                    <span className={cn('hidden text-end text-xs tabular-nums sm:block', out ? 'font-medium text-destructive' : 'text-muted-foreground')}>{Math.abs(off) < 0.5 ? 'on plan' : `${Math.abs(off).toFixed(0)} ${off > 0 ? 'over' : 'under'}${out ? ', too far' : ''}`}</span>
                  </li>
                );
              })}
            </ul>
            <div className="mt-5 grid gap-x-8 gap-y-4 border-t pt-5 sm:grid-cols-2">
              <label className="block text-[13px]"><span className="flex justify-between gap-3"><span className="font-medium">Let it drift by</span><span className="tabular-nums text-muted-foreground">{band} points</span></span><Slider min={1} max={10} value={band} onValueChange={(v) => change(() => setBand(v))} showValue={false} aria-valuetext={`${band} points`} className="mt-1 pt-0" /></label>
              <label className="block text-[13px]"><span className="flex justify-between gap-3"><span className="font-medium">Add new money</span><span className="tabular-nums text-muted-foreground">{add ? money(add) : 'none'}</span></span><Slider min={0} max={1000000} step={50000} value={add} onValueChange={(v) => change(() => setAdd(v))} showValue={false} aria-valuetext={money(add)} className="mt-1 pt-0" /></label>
            </div>
          </section>

          <section aria-labelledby="wr-trades" className="flex-1 p-5 sm:px-8 sm:py-6">
            <h2 id="wr-trades" className="text-sm font-semibold">{trades.length ? `${trades.length} ${trades.length === 1 ? 'trade' : 'trades'} to make` : 'Nothing to trade'}</h2>
            {trades.length ? (
              <ul className="mt-2 divide-y">
                {trades.map((t) => {
                  const h = HOLDINGS.find((x) => x.id === t.id)!;
                  return <li key={t.id} className="flex items-center gap-3 py-2.5 text-[13px]"><span className={cn('w-9 shrink-0 font-medium', t.units < 0 ? 'text-destructive' : 'text-success')}>{t.units < 0 ? 'Sell' : 'Buy'}</span><span className="min-w-0 flex-1"><span className="font-medium tabular-nums">{Math.abs(t.units).toLocaleString('en-IN')}</span> units of {h.fund}{t.units < 0 && h.units - h.fresh === -t.units && h.fresh > 0 ? <span className="block text-xs text-muted-foreground">The other {h.fresh} were bought this year, so they stay.</span> : null}</span><span className="tabular-nums">{money(Math.abs(t.units) * h.price)}</span></li>;
                })}
              </ul>
            ) : <p className="mt-2 text-[13px] text-muted-foreground">Selling has a cost, so nothing is sold until a part drifts more than {band} points.</p>}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p role="status" className="text-[13px] text-muted-foreground">{done ? 'Sent to Anita Desai to approve.' : tax > 0 ? <>About {money(tax)} of tax on the gain.</> : trades.length ? 'Nothing is sold, so there is no tax.' : ''}</p>
              <Button disabled={!trades.length || done} onClick={() => { setDone(true); setView('after'); }}>{done ? 'Sent' : 'Send for approval'}</Button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

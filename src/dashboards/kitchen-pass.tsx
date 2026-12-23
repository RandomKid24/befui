'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { useFlip } from '@/components/ui/motion-hooks';
import { cn } from '@/lib/utils';

// The screen above a restaurant pass: paper orders hang on a rail, oldest first, and the counter below adds up what is still to cook.
const STATIONS = ['Tandoor', 'Curry', 'Fryer', 'Cold'] as const;
type Item = { qty: number; dish: string; ask?: string; station: (typeof STATIONS)[number]; done?: boolean };
type Order = { id: number; table: string; guests: number; at: number; items: Item[] };
const i = (qty: number, dish: string, station: Item['station'], ask?: string, done?: boolean): Item => ({ qty, dish, station, ask, done });
const OPEN: Order[] = [
  { id: 118, table: '7', guests: 4, at: -790, items: [i(2, 'Butter naan', 'Tandoor', undefined, true), i(1, 'Dal makhani', 'Curry', undefined, true), i(1, 'Paneer tikka', 'Tandoor'), i(2, 'Jeera rice', 'Curry', undefined, true)] },
  { id: 119, table: '12', guests: 2, at: -575, items: [i(1, 'Fish curry', 'Curry', 'No coconut'), i(1, 'Onion bhaji', 'Fryer', undefined, true), i(2, 'Butter naan', 'Tandoor')] },
  { id: 121, table: '3', guests: 6, at: -340, items: [i(2, 'Paneer tikka', 'Tandoor'), i(1, 'Samosa plate', 'Fryer', 'Nut allergy'), i(3, 'Dal makhani', 'Curry'), i(2, 'Green salad', 'Cold', undefined, true), i(6, 'Butter naan', 'Tandoor')] },
  { id: 122, table: 'Bar 2', guests: 1, at: -160, items: [i(1, 'Onion bhaji', 'Fryer'), i(1, 'Mango lassi', 'Cold')] },
  { id: 123, table: '9', guests: 3, at: -45, items: [i(2, 'Fish curry', 'Curry'), i(1, 'Paneer tikka', 'Tandoor', 'Extra hot'), i(3, 'Jeera rice', 'Curry'), i(3, 'Mango lassi', 'Cold')] },
];
const WAITING: Omit<Order, 'at'>[] = [
  { id: 124, table: '5', guests: 2, items: [i(1, 'Samosa plate', 'Fryer'), i(1, 'Dal makhani', 'Curry'), i(2, 'Butter naan', 'Tandoor')] },
  { id: 125, table: '14', guests: 5, items: [i(2, 'Paneer tikka', 'Tandoor'), i(2, 'Fish curry', 'Curry', 'Mild'), i(5, 'Jeera rice', 'Curry')] },
];
const SOON = 480;
const LATE = 720;
const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const PAPER = 'light bg-[#fffdf7] text-[#1c1917] after:absolute after:inset-x-0 after:top-full after:-mt-px after:h-1.5 after:bg-[conic-gradient(from_-45deg_at_bottom,#fffdf7_90deg,#0000_0)] after:bg-[length:12px_100%]'; // torn along the bottom

export default function KitchenPass() {
  const [now, setNow] = React.useState(0);
  const [orders, setOrders] = React.useState(OPEN);
  const [waiting, setWaiting] = React.useState(WAITING);
  const [served, setServed] = React.useState<(Order & { took: number })[]>([]);
  const [find, setFind] = React.useState<string>();
  const rail = React.useRef<HTMLOListElement>(null);
  useFlip(rail);
  React.useEffect(() => { const t = setInterval(() => setNow((n) => n + 1), 1000); return () => clearInterval(t); }, []);

  const late = orders.filter((o) => now - o.at >= LATE).length;
  const toggle = (id: number, k: number) => setOrders((os) => os.map((o) => (o.id === id ? { ...o, items: o.items.map((x, j) => (j === k ? { ...x, done: !x.done } : x)) } : o)));
  const serve = (o: Order) => { setOrders((os) => os.filter((x) => x.id !== o.id)); setServed((s) => [{ ...o, took: now - o.at }, ...s]); };
  const recall = () => { const [last, ...rest] = served; if (!last) return; const { took: _, ...o } = last; setServed(rest); setOrders((os) => [...os, o].sort((a, b) => a.at - b.at)); };
  const fire = () => { const [next, ...rest] = waiting; if (!next) return; setWaiting(rest); setOrders((os) => [...os, { ...next, at: now }]); };

  const toCook = STATIONS.map((station) => {
    const dishes = new Map<string, number>();
    for (const o of orders) for (const x of o.items) if (x.station === station && !x.done) dishes.set(x.dish, (dishes.get(x.dish) ?? 0) + x.qty);
    return { station, dishes: [...dishes].sort((a, b) => b[1] - a[1]), total: [...dishes.values()].reduce((s, n) => s + n, 0) };
  });
  const busiest = Math.max(...toCook.map((s) => s.total));

  return (
    <div className="dark overflow-hidden rounded-2xl border bg-background text-left text-foreground">
      <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-4">
        <h1 className="text-xl font-semibold tracking-tight">{orders.length ? `${orders.length} orders on the pass` : 'The pass is clear'}</h1>
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {late > 0 ? <b className="font-semibold text-destructive">{late} late</b> : 'None late'}, {orders.reduce((s, o) => s + o.guests, 0)} guests waiting{served.length > 0 && `, last served in ${clock(served[0]!.took)}`}
        </p>
        <div className="flex gap-2 sm:ms-auto">
          <Button size="sm" variant="outline" disabled={!served.length} onClick={recall}>Bring back last</Button>
          <Button size="sm" disabled={!waiting.length} onClick={fire}>{waiting.length ? `Start table ${waiting[0]!.table}` : 'No tables waiting'}</Button>
        </div>
      </header>

      <div className="relative">
        <div aria-hidden className="absolute inset-x-0 top-0 h-5 border-y border-white/15 bg-gradient-to-b from-[#5b626d] via-[#343a43] to-[#20242a]" />
        <ol ref={rail} tabIndex={0} aria-label="Orders, oldest first" className="relative flex min-h-[27rem] items-start gap-4 overflow-x-auto px-5 pb-6 pt-2.5 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">
          {orders.map((o) => {
            const age = now - o.at;
            const left = o.items.filter((x) => !x.done).length;
            const state = age >= LATE ? 'Late' : age >= SOON ? 'Due soon' : 'On time';
            return (
              <li key={o.id} data-flip={o.id} className="relative w-60 shrink-0">
                <span aria-hidden className="absolute left-1/2 top-0 z-10 h-4 w-14 -translate-x-1/2 rounded-sm bg-[#0d0f12] shadow-md" />
                <article aria-label={`Table ${o.table}, order ${o.id}`} className={cn(PAPER, 'relative pb-3.5')}>
                  <div className={cn('flex items-end justify-between gap-2 px-4 pb-2.5 pt-6', state === 'Late' ? 'bg-[#c81e3a] text-white' : state === 'Due soon' ? 'bg-[#fcd34d]' : 'border-b border-dashed border-black/25')}>
                    <div><p className="text-xs">{state}</p><p className="text-3xl font-semibold leading-none tabular-nums">{clock(age)}</p></div>
                    <div className="text-right"><p className="text-xs">{o.guests} {o.guests === 1 ? 'guest' : 'guests'}</p><p className="text-lg font-semibold leading-none">{/^\d/.test(o.table) ? `Table ${o.table}` : o.table}</p></div>
                  </div>
                  <ul className="py-1.5">
                    {o.items.map((x, k) => (
                      <li key={k}>
                        <button type="button" aria-pressed={!!x.done} onClick={() => toggle(o.id, k)} className={cn('flex min-h-10 w-full items-baseline gap-2.5 px-4 py-1.5 text-left text-[15px] outline-none transition-colors hover:bg-black/5 focus-visible:bg-black/10', find === x.dish && !x.done && 'bg-[#bfdbfe] hover:bg-[#bfdbfe]')}>
                          <span className={cn('w-5 shrink-0 text-right font-semibold tabular-nums', x.done && 'opacity-60')}>{x.qty}</span>
                          <span className="min-w-0"><span className={cn(x.done && 'line-through opacity-60')}>{x.dish}</span>{x.ask && <span className={cn('block text-[13px] font-semibold text-[#b01030]', x.done && 'opacity-60')}>{x.ask}</span>}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                  <div className="border-t border-dashed border-black/25 px-4 pt-3">
                    <button type="button" disabled={left > 0} onClick={() => serve(o)} className="h-10 w-full rounded-md bg-[#1c1917] text-sm font-semibold text-white outline-none transition-[opacity,scale] active:scale-(--press) focus-visible:ring-2 focus-visible:ring-[#2563eb] focus-visible:ring-offset-2 disabled:bg-transparent disabled:font-medium disabled:text-[#57534e] disabled:active:scale-100">{left ? `${left} left to cook` : 'Serve'}</button>
                    <p className="mt-2 text-center font-mono text-[11px] text-[#57534e]">#{o.id}</p>
                  </div>
                </article>
              </li>
            );
          })}
          {!orders.length && <li className="m-auto text-center text-sm text-muted-foreground">Every order is out.{waiting.length > 0 && ` Table ${waiting[0]!.table} is ready to start.`}</li>}
        </ol>
      </div>

      <section aria-labelledby="kp-cook" className="border-t">
        <div className="flex flex-wrap items-baseline justify-between gap-2 px-5 pt-4">
          <h2 id="kp-cook" className="text-sm font-semibold">Still to cook, all orders together</h2>
          <p className="text-xs text-muted-foreground">Pick a dish to see which orders want it</p>
        </div>
        <div className="grid grid-cols-2 px-3 pb-4 pt-2 lg:grid-cols-4">
          {toCook.map((s) => (
            <div key={s.station} className="px-2 py-2">
              <div className="flex items-baseline justify-between text-[13px]"><h3 className="font-medium">{s.station}</h3><span className="tabular-nums text-muted-foreground">{s.total}</span></div>
              <div aria-hidden className="mt-1.5 h-1 rounded-full bg-secondary"><div className={cn('h-full rounded-full transition-[width] duration-(--dur-base) motion-reduce:transition-none', s.total === busiest ? 'bg-warning' : 'bg-foreground/60')} style={{ width: `${busiest ? (s.total / busiest) * 100 : 0}%` }} /></div>
              <ul className="mt-2">
                {s.dishes.map(([dish, n]) => (
                  <li key={dish}><button type="button" aria-pressed={find === dish} onClick={() => setFind(find === dish ? undefined : dish)} className={cn('flex min-h-10 w-full items-center gap-3 rounded-md px-2 text-left text-sm outline-none transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring', find === dish && 'bg-accent text-accent-foreground hover:bg-accent')}><b className="w-6 text-right text-xl font-semibold tabular-nums">{n}</b><span className="truncate">{dish}</span></button></li>
                ))}
                {!s.dishes.length && <li className="flex min-h-10 items-center px-2 text-sm text-muted-foreground">Nothing to cook</li>}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

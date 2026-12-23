'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { MinusIcon, PlusIcon } from '@/components/ui/icons';
import { SeatMap, findSeats, seatRow, type Seat, type SeatRow } from '@/components/ui/seat-map';
import { cn } from '@/lib/utils';

// One performance, seen as its seats. Selling, holding and pricing happen on the plan, and the forecast is worked out again from what is left.
type Zone = { id: string; name: string; base: number; perDay: number; steep: number };
const ZONES: Zone[] = [
  { id: 'front', name: 'Stalls', base: 1200, perDay: 2.6, steep: 1.7 },
  { id: 'middle', name: 'Dress circle', base: 850, perDay: 2.9, steep: 1.3 },
  { id: 'back', name: 'Gallery', base: 400, perDay: 2.3, steep: 0.7 },
];
const LEFT = 9; // days to opening night
const PLAN: [string, string, string][] = [
  ['A', 'xxx.xxoxxxoxxx.xxo', 'front'], ['B', 'oxx.xxxxxxxxxx.oxx', 'front'], ['C', 'xxx.oxxhhhhxxo.xoo', 'front'], ['D', 'oox.xxxhhhhxxx.ooo', 'front'],
  ['E', 'ooo.xxooxxxxoo.xxo', 'middle'], ['F', 'oxx.ooxxxxooxx.ooo', 'middle'], ['G', 'ooo.ooxxoooxxo.ooo', 'middle'],
  ['H', 'ooo.oooxxxxooo.oxx', 'back'], ['J', 'oxx.ooooxxoooo.ooo', 'back'], ['K', 'wwo.oooooooooo.oww', 'back'],
];
const START = PLAN.map(([l, p, z]) => seatRow(l, p, z));
const SOLD_BY_DAY = [0, 9, 15, 19, 22, 28, 40, 47, 51, 54, 58]; // seats sold at the end of each day so far, the last is today
const rupees = (v: number) => `₹${Math.round(v).toLocaleString('en-IN')}`;
const seats = (rows: SeatRow[]) => rows.flatMap((r) => r.seats).filter((s): s is Seat => !!s);

/** Seats a zone will still sell by opening night at a price. Dearer than usual sells slower, by how much that zone minds. */
export const willSell = (z: Zone, price: number, free: number) => Math.min(free, z.perDay * LEFT * (z.base / price) ** (1 + z.steep));
/** The price, in steps of 50, that brings in the most from the seats left. */
export function bestPrice(z: Zone, free: number) {
  let best = z.base;
  for (let p = z.base * 0.5; p <= z.base * 1.6; p += 50) { const v = Math.round(p / 50) * 50; if (v * willSell(z, v, free) > best * willSell(z, best, free) + 1) best = v; }
  return best;
}

export default function BoxOffice() {
  const [rows, setRows] = React.useState(START);
  const [price, setPrice] = React.useState<Record<string, number>>(Object.fromEntries(ZONES.map((z) => [z.id, z.base])));
  const [picked, setPicked] = React.useState<string[]>(['C7', 'C8', 'C9', 'C10']);
  const [takings, setTakings] = React.useState(() => seats(START).reduce((t, s) => t + (s.status === 'taken' ? ZONES.find((z) => z.id === s.zone)!.base : 0), 0));
  const [said, setSaid] = React.useState('These four are held for the press until Friday.');
  const all = seats(rows);
  const sold = all.filter((s) => s.status === 'taken').length;
  const zones = ZONES.map((z) => {
    const mine = all.filter((s) => s.zone === z.id);
    const free = mine.filter((s) => s.status === 'free').length;
    return { ...z, now: price[z.id]!, all: mine.length, free, held: mine.filter((s) => s.status === 'held').length, sold: mine.length - free - mine.filter((s) => s.status === 'held').length, more: willSell(z, price[z.id]!, free), best: bestPrice(z, free) };
  });
  const ahead = zones.reduce((t, z) => t + z.more * z.now, 0);
  const more = Math.round(zones.reduce((t, z) => t + z.more, 0));
  const chosen = all.filter((s) => picked.includes(s.id));
  const cost = chosen.reduce((t, s) => t + price[s.zone]!, 0);
  const set = (status: Seat['status'], text: string) => {
    if (status === 'taken') setTakings((t) => t + cost);
    setRows((r) => r.map((row) => ({ ...row, seats: row.seats.map((s) => (s && picked.includes(s.id) ? { ...s, status } : s)) })));
    setPicked([]); setSaid(text);
  };
  const names = picked.length > 4 ? `${picked.length} seats` : picked.join(', ');
  const free = chosen.every((s) => s.status === 'free');
  const held = chosen.length > 0 && chosen.every((s) => s.status === 'held');

  // sales so far, then a straight run to what is expected
  const W = 360, H = 120, days = SOLD_BY_DAY.length - 1 + LEFT;
  const x = (d: number) => (d / days) * W, y = (n: number) => H - (n / all.length) * H;
  const today = SOLD_BY_DAY.length - 1;
  const soFar = SOLD_BY_DAY.map((n, d) => [x(d), y((n / SOLD_BY_DAY[today]!) * sold)]);

  return (
    <div className="overflow-hidden rounded-2xl border bg-background text-left text-foreground">
      <div className="grid xl:grid-cols-[minmax(0,1fr)_25rem]">
        <div className="flex min-w-0 flex-col">
          <header className="px-5 pt-5 sm:px-6">
            <p className="text-[13px] text-muted-foreground">The Paper Lantern, Rang Theatre. Opening night, Friday 23 January, 19:30</p>
            <h1 className="mt-1 text-2xl font-semibold leading-tight tracking-tight">{sold} of {all.length} seats are sold, and {sold + more >= all.length - 2 ? 'the house should be full' : `about ${all.length - sold - more} will be empty`}</h1>
          </header>
          <div className="my-auto px-3 pb-6 pt-6 sm:px-6"><SeatMap label="Seats in the theatre" rows={rows} zones={ZONES.map((z) => ({ ...z, price: price[z.id]! }))} value={picked} onValueChange={(v) => { setPicked(v); setSaid(''); }} canPick={(s) => s.status !== 'taken'} max={20} curve={16} size={30} format={rupees} /></div>
          <div className="flex min-h-[4.25rem] flex-wrap items-center gap-x-4 gap-y-3 border-t px-5 py-4 sm:px-6">
            <p role="status" className="min-w-0 flex-1 basis-52 text-[13px]">{picked.length ? <><span className="font-medium">{names}</span> <span className="tabular-nums text-muted-foreground">{rupees(cost)}{said ? `. ${said}` : ''}</span></> : <span className="text-muted-foreground">{said || 'Pick seats on the plan to sell, hold or release them.'}</span>}</p>
            {picked.length > 0 && <>
              <Button size="sm" variant="ghost" onClick={() => { setPicked([]); setSaid(''); }}>Clear</Button>
              {held ? <Button size="sm" variant="outline" onClick={() => set('free', `${names} can be sold again.`)}>Release</Button> : <Button size="sm" variant="outline" disabled={!free} onClick={() => set('held', `${names} on hold.`)}>Hold</Button>}
              <Button size="sm" onClick={() => set('taken', `${names} sold for ${rupees(cost)}.`)}>Sell {picked.length}</Button>
            </>}
            {!picked.length && <div className="flex flex-wrap items-center gap-2 text-[13px]"><span className="text-muted-foreground">Best seats together</span>{[2, 4, 6].map((n) => <Button key={n} size="sm" variant="outline" aria-label={`Best ${n} seats together`} onClick={() => { const got = findSeats(rows, n); setPicked(got); setSaid(got.length ? '' : `There are no ${n} seats side by side.`); }}>{n}</Button>)}</div>}
          </div>
        </div>

        <aside className="flex flex-col divide-y border-t xl:border-s xl:border-t-0">
          <section aria-labelledby="bo-money" className="p-5 sm:p-6">
            <h2 id="bo-money" className="text-sm font-semibold">Takings by opening night</h2>
            <p className="mt-1 text-4xl font-semibold tracking-tight tabular-nums">{rupees(takings + ahead)}</p>
            <p className="mt-1 text-[13px] text-muted-foreground"><span className="tabular-nums">{rupees(takings)}</span> is already in the bank.</p>
            <svg viewBox={`0 -8 ${W} ${H + 26}`} role="img" aria-label={`${sold} seats sold so far, ${sold + more} expected of ${all.length}`} className="mt-5 block w-full overflow-visible text-[11px]">
              <path d={`M0 0H${W}`} className="stroke-foreground/30" strokeDasharray="3 3" /><text x="0" y="12" className="fill-muted-foreground">{all.length} seats</text>
              <path d={`M0 ${H}H${W}`} className="stroke-border" />
              <path d={`M${soFar.map((p) => p.join(' ')).join('L')}L${x(today)} ${H}L0 ${H}Z`} className="fill-primary/12" />
              <path d={`M${soFar.map((p) => p.join(' ')).join('L')}`} fill="none" strokeWidth="2" className="stroke-primary" />
              <path d={`M${x(today)} ${y(sold)}L${W} ${y(sold + more)}`} fill="none" strokeWidth="2" strokeDasharray="4 4" className="stroke-primary" />
              <circle cx={x(today)} cy={y(sold)} r="4" strokeWidth="2" className="fill-primary stroke-background" /><circle cx={W} cy={y(sold + more)} r="4" strokeWidth="2" className="fill-background stroke-primary" />
              <text x={x(today)} y={H + 15} textAnchor="middle" className="fill-muted-foreground">Today</text><text x={W} y={H + 15} textAnchor="end" className="fill-muted-foreground">23 Jan</text>
              <text x={x(today) + 9} y={y(sold) + 15} className="fill-foreground font-medium">{sold}</text><text x={W} y={y(sold + more) + 20} textAnchor="end" className="fill-foreground font-medium">{sold + more}</text>
            </svg>
          </section>

          <section aria-labelledby="bo-price" className="flex-1 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3"><h2 id="bo-price" className="text-sm font-semibold">Prices from tomorrow</h2><Button size="sm" variant="soft" disabled={zones.every((z) => z.best === z.now)} onClick={() => setPrice(Object.fromEntries(zones.map((z) => [z.id, z.best])))}>Use the best prices</Button></div>
            <ul className="mt-2 divide-y">
              {zones.map((z) => {
                const gain = z.best * willSell(z, z.best, z.free) - z.now * z.more;
                const step = (d: number) => setPrice((p) => ({ ...p, [z.id]: Math.max(100, p[z.id]! + d) }));
                const btn = 'grid size-8 place-items-center rounded-md outline-none transition-colors duration-(--dur-fast) hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-3.5';
                return (
                  <li key={z.id} className="py-3.5">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm font-medium">{z.name}</p>
                      <div role="group" aria-label={`${z.name} price`} className="flex items-center rounded-md border"><button type="button" aria-label="50 less" className={btn} onClick={() => step(-50)}><MinusIcon /></button><output className="w-16 text-center text-sm font-medium tabular-nums">{rupees(z.now)}</output><button type="button" aria-label="50 more" className={btn} onClick={() => step(50)}><PlusIcon /></button></div>
                    </div>
                    <div role="img" aria-label={`${z.sold} sold, ${Math.round(z.more)} more expected, ${z.held} held, of ${z.all}`} className="mt-2.5 flex h-2 gap-0.5 overflow-hidden rounded-[2px]">
                      {([['bg-primary', z.sold], ['bg-primary/35', z.more], ['bg-foreground/35', z.held], ['bg-foreground/10', z.free - z.more]] as const).map(([c, n], i) => n > 0.2 && <span key={i} className={cn('transition-[flex-grow] duration-(--dur-base) motion-reduce:transition-none', c)} style={{ flex: `${n} 0 0` }} />)}
                    </div>
                    <p className="mt-2 text-[13px] text-muted-foreground">{z.free === 0 ? 'Nothing left to sell.' : <>{z.free} left, {Math.round(z.more) >= z.free ? 'all should sell' : `${Math.round(z.more)} should sell`}. {gain > 200 ? <span className="text-foreground">{rupees(z.best)} would bring in {rupees(gain)} more.</span> : 'This is the best price.'}</>}</p>
                  </li>
                );
              })}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}

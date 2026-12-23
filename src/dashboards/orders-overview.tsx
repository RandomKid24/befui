'use client';

import * as React from 'react';
import { dayGap as between, dayPlus as plus, formatCurrency, formatDay as say, plural as count } from '@/components/ui/format';
import { TruckIcon } from '@/components/ui/icons';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { WorkScreen, type WorkColumn, type WorkNeed, type WorkRow, type WorkView } from '@/components/ui/work-screen';
import { cn } from '@/lib/utils';

// Every date is yyyy-mm-dd, every amount is in rupees.
/** A customer's order. `sent` is the day it went out; without it the order is still here. */
export interface Order { id: string; customer: string; branch: string; items: string; amount: number; promised: string; sent?: string }
/** `perDay` is what you use or sell a day, `wait` how many days the supplier takes, `cost` what one costs you. */
export interface Stock { id: string; item: string; branch: string; left: number; perDay: number; wait: number; cost: number }
/** What you ordered from a supplier and does not have yet. */
export interface Purchase { id: string; supplier: string; stock: string; qty: number; due: string; amount: number }
export type Act = 'send' | 'order' | 'ask' | 'receive';

const short = (n: number) => formatCurrency(n, { compact: true });
const DAYS = 28;

/**
 * How many days an item lasts, in how many days new stock is here (on its way, or if you order today), and how many days lie between: the days without it.
 * `order` is enough for the wait and two weeks after.
 */
export function runway(s: Stock, today: string, coming?: Purchase) {
  const lasts = s.perDay > 0 ? Math.floor(s.left / s.perDay) : Infinity, here = coming ? Math.max(1, between(today, coming.due)) : s.wait;
  return { lasts, here, without: Math.max(0, here - lasts), order: Math.max(0, Math.ceil(s.perDay * (s.wait + 14) - s.left)) };
}

// Demo data: a furniture maker with three branches. Swap it for your own rows.
const TODAY = '2026-12-24', BRANCHES = ['Pune', 'Mumbai', 'Nashik'];
const DEMO_STOCK: Stock[] = ([['Office chair, black', 34, 11, 5, 2_900], ['Foam block, 4 in', 28, 9, 7, 640], ['Drawer slides', 410, 62, 9, 95], ['Teak plank, 6 ft', 90, 8, 14, 1_850], ['Wood glue, 5 kg', 22, 2, 4, 780], ['Steel legs, set', 160, 14, 10, 720], ['Walnut veneer', 75, 4, 12, 1_100], ['Desk lamp', 64, 3, 9, 860], ['Cafe chair', 140, 6, 8, 1_700], ['Bed frame, queen', 31, 1, 15, 9_400], ['Packing foam', 900, 24, 3, 28], ['Marble top, round', 44, 0.2, 21, 6_800], ['Brass handles', 1_900, 9, 6, 140], ['Glass shelf, 4 ft', 120, 1, 12, 1_250]] as const)
  .map(([item, left, perDay, wait, cost], i) => ({ id: `ITM-${40 + i}`, item, branch: BRANCHES[i % 3]!, left, perDay, wait, cost }));
const DEMO_BUYS: Purchase[] = ([['Slide Works', 2, 900, 3, 85_500], ['Timber Yard', 3, 160, -2, 296_000], ['Metal Mart', 5, 240, 8, 172_800], ['Veneer House', 6, 60, 0, 66_000], ['Light Room', 7, 40, 12, 34_400]] as const)
  .map(([supplier, s, qty, n, amount], i) => ({ id: `PO-${880 + i}`, supplier, stock: `ITM-${40 + s}`, qty, due: plus(TODAY, n), amount }));
const DEMO_ORDERS: Order[] = (() => {
  const who = ['Harbour House', 'Mint Cafe', 'Orbit Labs', 'Lotus School', 'Peak Dental', 'Delta Gym', 'Kite Studio', 'Sage Clinic', 'Fernway Homes', 'Cedar Hotels', 'Blue Door Rentals', 'Mango Books'], what = ['24 bedside tables', '6 salon chairs', '18 cafe chairs', '12 standing desks', '9 book shelves', '60 classroom chairs', '20 desks', '4 drafting tables', '10 benches', '3 wardrobes'];
  const waiting = [-2, -1, 0, 0, 0, 1, 2, 2, 4, 5, 7, 11].map((n, i): Order => ({ id: `SO-${3310 + i}`, customer: who[(i * 5) % 12]!, branch: BRANCHES[i % 3]!, items: what[i % 10]!, amount: 65_000 + ((i * 37) % 13) * 31_000, promised: plus(TODAY, n) }));
  const gone = Array.from({ length: 96 }, (_, i): Order => { const sent = plus(TODAY, -1 - Math.floor(i * 0.57)); return { id: `SO-${3309 - i}`, customer: who[(i * 7) % 12]!, branch: BRANCHES[(i * 2) % 3]!, items: what[(i * 3) % 10]!, amount: 40_000 + ((i * 29) % 19) * 17_000, sent, promised: plus(sent, (i * 13) % 11 === 4 || (i > 24 && i < 35 && i % 3 === 0) ? -(1 + (i % 4)) : i % 3) }; });
  return [...waiting, ...gone];
})();

/** The next four weeks for the items that run out first: how long each lasts, when new stock is here, and the days between. */
function Runway({ rows, today, onOpen }: { rows: { id: string; item: string; left: number; coming?: Purchase; lasts: number; here: number; without: number }[]; today: string; onOpen: (id: string) => void }) {
  const at = (n: number) => `${(Math.min(n, DAYS) / DAYS) * 100}%`;
  return (
    <div className="text-xs text-muted-foreground">
      <div aria-hidden className="grid gap-x-5 @3xl/page:grid-cols-[11.5rem_minmax(0,1fr)]"><span className="@max-3xl/page:hidden" /><div className="relative h-5">{[0, 7, 14, 21, 28].map((n) => <span key={n} className={cn('absolute whitespace-nowrap', n === DAYS ? '-translate-x-full rtl:translate-x-full' : n && '-translate-x-1/2 rtl:translate-x-1/2')} style={{ insetInlineStart: at(n) }}>{n ? say(plus(today, n)) : 'Today'}</span>)}</div></div>
      <ul>
        {rows.map((r) => (
          <li key={r.id}>
            <button type="button" onClick={() => onOpen(r.id)} aria-label={`${r.item}, lasts ${count(r.lasts, 'day')}, new stock in ${count(r.here, 'day')}${r.without ? `, ${count(r.without, 'day')} without it` : ''}`}
              className="group grid w-full items-center gap-x-5 gap-y-1 rounded-md py-1.5 text-start outline-none focus-visible:ring-2 focus-visible:ring-ring @3xl/page:grid-cols-[11.5rem_minmax(0,1fr)]">
              <span className="flex min-w-0 items-baseline justify-between gap-2"><span className="truncate text-sm font-medium text-foreground group-hover:text-primary">{r.item}</span><span className="shrink-0 tabular-nums">{r.left} left</span></span>
              <span className="relative block h-7 border-s">
                {[7, 14, 21, 28].map((n) => <span key={n} className="absolute inset-y-0 border-s border-dashed" style={{ insetInlineStart: at(n) }} />)}
                <span className="absolute inset-x-0 top-1/2 h-px bg-border" />
                <span className={cn('absolute inset-y-1.5 start-0 rounded-e-[4px] transition-[filter] group-hover:brightness-110', r.without ? 'bg-destructive' : 'bg-primary')} style={{ width: `max(3px, ${at(r.lasts)})` }} />
                {r.without > 0 && r.lasts < DAYS && (
                  <span className="absolute inset-y-1.5 flex items-center overflow-hidden rounded-[3px] bg-destructive/8 bg-[repeating-linear-gradient(135deg,color-mix(in_oklab,var(--destructive)_38%,transparent)_0_1.5px,transparent_1.5px_6px)]" style={{ insetInlineStart: `calc(${at(r.lasts)} + 2px)`, width: `calc(${at(Math.min(r.here, DAYS) - r.lasts)} - 4px)` }} />
                )}
                {r.here <= DAYS && <span className={cn('absolute top-1/2 grid size-5 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full ring-2 ring-background rtl:translate-x-1/2 [&_svg]:size-3', r.coming ? 'bg-foreground text-background' : 'bg-secondary text-muted-foreground')} style={{ insetInlineStart: `clamp(0.6rem, ${at(r.here)}, calc(100% - 0.6rem))` }}><TruckIcon /></span>}
                {r.without > 0 && <span className="absolute top-1/2 -translate-y-1/2 whitespace-nowrap ps-4 font-medium text-destructive" style={{ insetInlineStart: at(Math.min(r.here, 21)) }}>{count(r.without, 'day')} without</span>}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1"><span className="flex items-center gap-2"><span className="h-2.5 w-4 rounded-[3px] bg-primary" />What you have lasts this long</span><span className="flex items-center gap-2"><span className="grid size-4 place-items-center rounded-full bg-foreground text-background [&_svg]:size-2.5"><TruckIcon /></span>New stock on its way</span><span className="flex items-center gap-2"><span className="grid size-4 place-items-center rounded-full bg-secondary [&_svg]:size-2.5"><TruckIcon /></span>If you order today</span></p>
    </div>
  );
}

/**
 * The first screen for whoever sends and buys. Wants orders, stock and purchases as plain rows and works out what runs out, what goes today and what is late.
 * `onAct` is called when something is sent, ordered, asked for or received; give back new rows when it is saved.
 */
export default function OrdersOverview({ orders = DEMO_ORDERS, stock = DEMO_STOCK, purchases = DEMO_BUYS, today = TODAY, onAct }: { orders?: Order[]; stock?: Stock[]; purchases?: Purchase[]; today?: string; onAct?: (act: Act, id: string) => void }) {
  const [branch, setBranch] = React.useState('all');
  const [did, setDid] = React.useState<Record<string, Act>>({});
  React.useEffect(() => setDid((d) => Object.fromEntries(Object.entries(d).filter(([, a]) => a === 'ask'))), [orders, stock, purchases]); // new data shows the rest by itself

  const branches = [...new Set([...orders, ...stock].map((r) => r.branch))].sort(), here = (r: { branch: string }) => branch === 'all' || r.branch === branch;
  const item = new Map(stock.map((s) => [s.id, s])), bought = purchases.filter((p) => did[p.id] !== 'receive');
  const items = stock.filter(here).map((s) => {
    const got = purchases.filter((p) => p.stock === s.id && did[p.id] === 'receive').reduce((a, p) => a + p.qty, 0), now = { ...s, left: s.left + got };
    const plan = runway(now, today), coming = bought.find((p) => p.stock === s.id) ?? (did[s.id] === 'order' ? { id: '', supplier: '', stock: s.id, qty: plan.order, due: plus(today, s.wait), amount: plan.order * s.cost } : undefined);
    return { ...now, ...runway(now, today, coming), coming, worth: now.left * s.cost };
  }).sort((a, b) => a.lasts - b.lasts);
  // running out: there will be days without it. If it is already on its way there is nothing left to order.
  const out = items.filter((s) => s.without > 0).sort((a, b) => b.without - a.without || a.lasts - b.lasts), toOrder = out.filter((s) => !s.coming);
  const wait = orders.filter((o) => here(o) && !o.sent && did[o.id] !== 'send').sort((a, b) => (a.promised < b.promised ? -1 : 1)), late = wait.filter((o) => o.promised < today), dueNow = wait.filter((o) => o.promised === today);
  const buys = bought.filter((p) => { const s = item.get(p.stock); return !s || here(s); }).sort((a, b) => (a.due < b.due ? -1 : 1)), lateBuys = buys.filter((p) => p.due < today);
  const weeks = Array.from({ length: 8 }, (_, i) => ({ from: plus(today, -7 * (8 - i) + 1), to: plus(today, -7 * (7 - i)) })), sent = orders.filter((o) => here(o) && o.sent && o.sent >= weeks[0]!.from && o.sent <= today);
  const share = (xs: Order[]) => (xs.length ? Math.round((xs.filter((o) => o.sent! <= o.promised).length / xs.length) * 100) : 0), onTime = share(sent), byWeek = weeks.map((w) => ({ ...w, all: sent.filter((o) => o.sent! >= w.from && o.sent! <= w.to) })), worst = byWeek.filter((w) => w.all.length).sort((a, b) => share(a.all) - share(b.all))[0];
  const still = items.filter((s) => s.lasts > 90).sort((a, b) => b.worth - a.worth), stuck = still.reduce((a, s) => a + s.worth, 0);

  const nextDays = (rows: string[]): WorkColumn[] => [{ key: 'late', label: 'Late', full: 'Late', value: rows.filter((d) => d < today).length, tone: 'bad' }, ...Array.from({ length: 7 }, (_, i): WorkColumn => { const d = plus(today, i); return { key: d, label: i ? say(d, { weekday: 'short', day: 'numeric' }) : 'Today', full: i ? say(d, { weekday: 'long', day: 'numeric', month: 'short' }) : 'Today', value: rows.filter((x) => x === d).length }; }), { key: 'later', label: 'Later', full: 'Later', value: rows.filter((d) => d > plus(today, 6)).length }];
  const dayKey = (d: string) => (d < today ? 'late' : d > plus(today, 6) ? 'later' : d);
  const dayState = (d: string): Pick<WorkRow, 'state' | 'tone'> => { const n = between(today, d); return { state: n < 0 ? `${count(-n, 'day')} late` : n ? `In ${count(n, 'day')}` : 'Today', tone: n < 0 ? 'bad' : n ? 'plain' : 'warn' }; };
  const stockRow = (s: (typeof items)[number]): WorkRow => ({
    id: s.id, group: s.id, name: s.item, more: `${s.id}, ${s.branch}`, when: s.lasts === Infinity ? 'Not used' : count(s.lasts, 'day'), whenAt: s.lasts, state: s.coming ? (s.coming.due < today ? `${s.coming.qty} were due ${say(s.coming.due)}` : `${s.coming.qty} here ${say(s.coming.due)}`) : s.without ? `Order ${s.order}` : s.lasts > 90 ? 'Not moving' : 'Enough', tone: s.without ? 'bad' : s.coming && s.coming.due < today ? 'warn' : s.coming || s.lasts > 90 ? 'plain' : 'good', value: String(s.left), n: s.left,
    facts: [['In stock', String(s.left)], ['Used a day', String(s.perDay)], ['Supplier takes', count(s.wait, 'day')], ['Days without it', s.without ? String(s.without) : 'None'], ['Worth', formatCurrency(s.worth)], ['Branch', s.branch]], act: s.coming || !s.order ? undefined : { kind: 'order', label: `Order ${s.order}`, done: `${s.order} ordered: ${s.item}` },
  });

  const views: WorkView[] = [
    {
      id: 'out', label: 'Running out', list: 'All stock', value: String(out.length), note: toOrder.length ? `${toOrder.length} to order now` : out.length ? 'New stock is on its way' : 'Enough of everything', tone: toOrder.length ? 'bad' : out.length ? 'plain' : 'good', heads: ['Item', 'Lasts', 'Status', 'In stock'], none: 'No stock items yet.',
      says: out.length ? `${out[0]!.item} is gone in ${count(out[0]!.lasts, 'day')}. New stock takes ${out[0]!.here}, so you are ${count(out[0]!.without, 'day')} without it.` : 'Everything lasts until new stock is here.',
      columns: items.map((s) => ({ key: s.id, label: s.item, full: s.item, value: s.lasts })), rows: items.map(stockRow), chart: ({ onOpen }) => <Runway rows={items.filter((s) => s.lasts < Infinity).slice(0, 8)} today={today} onOpen={onOpen} />,
    },
    {
      id: 'send', label: 'Orders to send', value: String(wait.length), note: late.length ? `${late.length} should have gone` : dueNow.length ? `${dueNow.length} go today` : 'All on time', tone: late.length ? 'bad' : 'good', heads: ['Customer', 'Promised', 'Status', 'Amount'], none: 'Every order has gone out.',
      says: !wait.length ? 'Every order has gone out.' : late.length ? `${count(late.length, 'order')} should have gone out already, and ${dueNow.length || 'none'} ${dueNow.length === 1 ? 'goes' : 'go'} today.` : dueNow.length ? `${count(dueNow.length, 'order')} ${dueNow.length === 1 ? 'goes' : 'go'} out today.` : 'Nothing has to go out today.',
      columns: wait.length ? nextDays(wait.map((o) => o.promised)) : [], rows: wait.map((o) => ({ id: o.id, group: dayKey(o.promised), name: o.customer, more: `${o.items}, ${o.branch}`, when: say(o.promised), whenAt: Date.parse(o.promised), ...dayState(o.promised), value: formatCurrency(o.amount), n: o.amount, facts: [['Order', o.id], ['Items', o.items], ['Promised', say(o.promised)], ['Branch', o.branch]], act: { kind: 'send', label: 'Mark as sent', done: `${o.id} to ${o.customer} is sent` } })),
    },
    {
      id: 'coming', label: 'Coming in', value: String(buys.length), note: lateBuys.length ? `${lateBuys.length} late` : 'None late', tone: lateBuys.length ? 'bad' : 'good', heads: ['Supplier', 'Due', 'Status', 'Amount'], none: 'Nothing is on its way to you.',
      says: lateBuys.length ? `${lateBuys[0]!.supplier} is ${count(between(lateBuys[0]!.due, today), 'day')} late with ${lateBuys[0]!.qty} of ${item.get(lateBuys[0]!.stock)?.item ?? 'your order'}.` : buys.length ? `The next delivery is ${buys[0]!.supplier}, ${buys[0]!.due === today ? 'today' : `on ${say(buys[0]!.due)}`}.` : 'Nothing is on its way to you.',
      columns: buys.length ? nextDays(buys.map((p) => p.due)) : [], rows: buys.map((p) => ({ id: p.id, group: dayKey(p.due), name: p.supplier, more: `${p.qty} of ${item.get(p.stock)?.item ?? p.stock}`, when: say(p.due), whenAt: Date.parse(p.due), ...(did[p.id] === 'ask' ? { state: 'Asked today', tone: 'plain' as const } : dayState(p.due)), value: formatCurrency(p.amount), n: p.amount, facts: [['Purchase', p.id], ['Item', item.get(p.stock)?.item ?? p.stock], ['How many', String(p.qty)], ['Due', say(p.due)]], act: { kind: 'receive', label: `Receive ${p.qty}`, done: `${p.qty} received from ${p.supplier}` } })),
    },
    {
      id: 'ontime', label: 'Sent on time', list: 'Sent in 8 weeks', value: sent.length ? `${onTime}%` : 'None yet', note: 'Last 8 weeks', tone: 'plain', unit: '%', down: true, heads: ['Customer', 'Sent', 'Status', 'Amount'], none: 'Nothing sent in 8 weeks.',
      says: worst ? `${sent.filter((o) => o.sent! <= o.promised).length} of ${sent.length} orders left on time. The worst week began on ${say(worst.from)}, with ${share(worst.all)}%.` : 'Nothing sent in 8 weeks.',
      columns: sent.length ? byWeek.map((w) => ({ key: w.from, label: say(w.from), full: `${say(w.from)} to ${say(w.to)}`, value: share(w.all), tone: w === worst && share(w.all) < 100 ? 'warn' : 'plain' })) : [],
      rows: sent.map((o) => { const n = between(o.promised, o.sent!); return { id: o.id, group: byWeek.find((w) => o.sent! >= w.from && o.sent! <= w.to)?.from ?? '', name: o.customer, more: `${o.items}, ${o.branch}`, when: say(o.sent!), whenAt: Date.parse(o.sent!), state: n > 0 ? `${count(n, 'day')} late` : 'On time', tone: n > 0 ? 'bad' : 'good', value: formatCurrency(o.amount), n: o.amount, facts: [['Order', o.id], ['Items', o.items], ['Promised', say(o.promised)], ['Sent', say(o.sent!)], ['Branch', o.branch]] }; }),
    },
    {
      id: 'still', label: 'Not moving', value: short(stuck), note: count(still.length, 'item'), tone: 'plain', money: true, down: true, heads: ['Item', 'Lasts', 'Status', 'In stock'], none: 'Everything moves within three months.',
      says: still.length ? `${short(stuck)} sits in ${count(still.length, 'item')} you will still have in three months.` : 'Everything moves within three months.', columns: still.slice(0, 8).map((s) => ({ key: s.id, label: s.item, full: s.item, value: s.worth })), rows: still.map(stockRow),
    },
  ];
  const needs: WorkNeed[] = [
    { name: 'Order stock', view: 'out', items: toOrder.map((s) => ({ id: s.id, title: s.item, more: `${count(s.without, 'day')} without it at best`, act: { kind: 'order', label: `Order ${s.order}`, done: `${s.order} ordered: ${s.item}` } })) },
    { name: 'Send out', view: 'send', items: [...late, ...dueNow].map((o) => ({ id: o.id, title: o.customer, more: `${o.items}, ${o.promised < today ? `${count(between(o.promised, today), 'day')} late` : 'today'}`, act: { kind: 'send', label: 'Sent', done: `${o.id} to ${o.customer} is sent` } })) },
    { name: 'Ask the supplier', view: 'coming', items: lateBuys.filter((p) => !did[p.id]).map((p) => ({ id: p.id, title: p.supplier, more: `${p.qty} of ${item.get(p.stock)?.item ?? p.stock}, ${count(between(p.due, today), 'day')} late`, act: { kind: 'ask', label: 'Ask', done: `Asked ${p.supplier} about ${p.id}` } })) },
    { name: 'Receive today', view: 'coming', items: buys.filter((p) => p.due === today).map((p) => ({ id: p.id, title: p.supplier, more: `${p.qty} of ${item.get(p.stock)?.item ?? p.stock}`, act: { kind: 'receive', label: 'Received', done: `${p.qty} received from ${p.supplier}` } })) },
  ];

  return (
    <WorkScreen
      title={say(today, { weekday: 'long', day: 'numeric', month: 'long' })} views={views} needs={needs} file={today}
      onAct={(kind, id) => { setDid((d) => ({ ...d, [id]: kind as Act })); onAct?.(kind as Act, id); }}
      tools={branches.length > 1 && (
        <Select value={branch} onValueChange={setBranch}>
          <SelectTrigger aria-label="Branch" className="h-8 w-auto gap-1.5 border-transparent bg-transparent px-2 text-[13px] font-medium shadow-none hover:bg-secondary"><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value="all">All branches</SelectItem>{branches.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}</SelectContent>
        </Select>
      )}
    />
  );
}

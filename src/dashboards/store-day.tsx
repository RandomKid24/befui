'use client';

import * as React from 'react';
import { smoothPath } from '@/components/ui/area-chart';
import { Button } from '@/components/ui/button';
import { CurrencyInput } from '@/components/ui/currency-input';
import { Drawer } from '@/components/ui/drawer';
import { dayPlus, formatCurrency, formatDay, plural } from '@/components/ui/format';
import { AlertIcon, CheckCircleIcon, ChevronLeftIcon, ChevronRightIcon, DownloadIcon, PrinterIcon, ShareIcon } from '@/components/ui/icons';
import { printElement } from '@/components/ui/print-sheet';
import { SearchInput } from '@/components/ui/search-input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Toaster, toast } from '@/components/ui/toast';
import { csvCell } from '@/components/ui/work-screen';
import { cn } from '@/lib/utils';

// Every time is in minutes after midnight (3:40 pm is 940), every amount is in rupees.
export type Pay = 'upi' | 'cash' | 'card';
export interface Shop { id: string; name: string; /** Cash in the drawer at opening. */ float: number; /** Cash counted at closing, once somebody has. */ counted?: number }
/** One bill. A negative amount is money given back. */
export interface Bill { id: string; shop: string; at: number; amount: number; pay: Pay; items: readonly (readonly [name: string, qty: number])[] }
export interface Shift { id: string; who: string; shop: string; from: number; to: number }
export interface Stock {
  id: string; item: string; shop: string;
  /** On the shelf at opening, and how many go on a usual day. */
  had: number; usual: number;
  /** Deliveries today. A negative one left for another shop. */
  comes?: readonly { at: number; qty: number }[];
}
export interface StoreDayData {
  day: string; now: number; open: number; close: number;
  shops: readonly Shop[]; bills: readonly Bill[]; shifts: readonly Shift[]; stock: readonly Stock[];
  /** For each shop, the sales of every half hour on the same weekday of the past weeks, one list for each week. */
  usual: Readonly<Record<string, readonly (readonly number[])[]>>;
}
/** What somebody decided on the screen, for your code to save. */
export type StoreAct =
  | { kind: 'shift'; shift: string; until: number }
  | { kind: 'bring'; item: string; qty: number; from: string; to: string }
  | { kind: 'order'; item: string; qty: number; to: string }
  | { kind: 'close'; shop: string; counted: number; short: number };

const HALF = 30, LONGEST = 600; // nobody is asked to stay longer than ten hours
const PAYS: readonly (readonly [Pay, string])[] = [['upi', 'UPI'], ['cash', 'Cash'], ['card', 'Card']];
const sum = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0);
const money = (n: number) => formatCurrency(Math.round(n));
const short = (n: number) => formatCurrency(Math.round(n), { compact: true });
const near = (m: number) => Math.round(m / 10) * 10;
const clock = (m: number) => `${Math.floor(m / 60) % 12 || 12}${m % 60 ? `:${String(m % 60).padStart(2, '0')}` : ''} ${m % 1440 < 720 ? 'am' : 'pm'}`;

/** Sales of every half hour from opening. */
export function halves(bills: readonly Bill[], open: number, close: number) {
  const out = Array<number>(Math.ceil((close - open) / HALF)).fill(0);
  for (const b of bills) out[Math.max(0, Math.min(out.length - 1, Math.floor((b.at - open) / HALF)))]! += b.amount;
  return out;
}
/** The lowest, middle and highest of the past weeks for every half hour. */
export const usualDay = (weeks: readonly (readonly number[])[], n: number) => Array.from({ length: n }, (_, i) => {
  const v = weeks.map((w) => w[i] ?? 0).sort((a, b) => a - b), half = v.length >> 1;
  return { lo: v[0] ?? 0, mid: v.length ? (v.length % 2 ? v[half]! : (v[half - 1]! + v[half]!) / 2) : 0, hi: v.at(-1) ?? 0 };
});
/** How much of a usual day is done at this time. */
export const doneBy = (mids: readonly number[], open: number, at: number) => sum(mids.map((m, i) => m * Math.max(0, Math.min(1, (at - open) / HALF - i))));
/** Today against the usual day. The first bills of the morning say little, so a tenth of a usual day is mixed in. */
export const pace = (got: number, done: number, whole: number) => (whole > 0 ? Math.max(0, got + whole / 10) / (done + whole / 10) : 1);

/** How many are on the shelf through the day: counted up to `at`, expected after it. `share` says how much of a usual day is done, from 0 to 1. */
export function shelf(s: Stock, sold: readonly { at: number; qty: number }[], at: number, open: number, close: number, share: (t: number) => number) {
  const came = (a: number, b: number) => sum((s.comes ?? []).filter((c) => c.at > a && c.at <= b).map((c) => c.qty));
  const steps = Array<number>(Math.ceil((close - open) / 15) + 1).fill(0);
  let gone = 0, run = 0;
  for (const x of sold) if (x.at <= at) { gone += x.qty; const k = Math.max(0, Math.ceil((x.at - open) / 15)); if (k < steps.length) steps[k]! += x.qty; }
  const day = s.usual * pace(gone, s.usual * share(at), s.usual), points: [number, number][] = [];
  for (let t = open, k = 0; t < at; t += 15, k++) points.push([t, Math.max(0, s.had + came(-1, t) - (run += steps[k]!))]);
  const left = Math.max(0, s.had + came(-1, at) - gone);
  points.push([at, left]);
  let level = left, out = left ? undefined : points.find((_, i) => points.slice(i).every((q) => !q[1]))![0], lack = 0;
  for (let t = at; t < close;) {
    const next = Math.min(close, t + 15), need = day * (share(next) - share(t)), had = level;
    if (need > had) { lack += need - had; out ??= had ? t + ((next - t) * had) / need : t; }
    level = Math.max(0, had - need) + came(t, next);
    if (level && out !== undefined) { out = undefined; lack = 0; } // a delivery ends it
    points.push([(t = next), level]);
  }
  return { points, left, out: lack >= 1 || !left ? out : undefined, lack, spare: Math.max(0, Math.floor(level - s.usual / 10)) };
}

/** People at the counter in every hour, and how many it takes. */
export const counter = (shifts: readonly Shift[], bills: readonly number[], open: number, perPerson: number) =>
  bills.map((n, i) => ({ at: open + i * 60, have: shifts.filter((s) => s.from <= open + i * 60 && s.to >= open + i * 60 + 60).length, need: Math.max(1, Math.ceil(n / perPerson)) }));
/** The hours after `at` with too few people, neighbours joined. */
export function gaps(hours: ReturnType<typeof counter>, at: number) {
  const out: { from: number; to: number; more: number }[] = [];
  for (const h of hours) {
    const more = h.need - h.have, last = out.at(-1);
    if (more <= 0 || h.at + 60 <= at) continue;
    if (last?.to === h.at && last.more === more) last.to += 60; else out.push({ from: h.at, to: h.at + 60, more });
  }
  return out;
}
/** Who could stay for a gap: still there now, leaves last before it ends, and not over ten hours. */
export const whoStays = (shifts: readonly Shift[], gap: { to: number }, at: number) =>
  shifts.filter((s) => s.to >= at && s.from <= at && s.to < gap.to && gap.to - s.from <= LONGEST).sort((a, b) => b.to - a.to)[0];

// Demo data: four grocery shops in Pune. Pass `data` to use your own.
const TODAY = '2026-12-24';
const SHAPE = [0.5, 0.7, 0.9, 1, 1.05, 1, 0.9, 0.8, 0.7, 0.6, 0.55, 0.5, 0.55, 0.6, 0.7, 0.85, 1.05, 1.3, 1.6, 1.9, 2, 1.9, 1.6, 1.2, 0.8, 0.4];
const ITEMS = [['Milk, 1 L', 0.3], ['Bread', 0.22], ['Eggs, 12', 0.16], ['Plum cake', 0.14], ['Paneer, 200 g', 0.1], ['Curd, 400 g', 0.13], ['Bananas, 6', 0.12], ['Tomatoes, 1 kg', 0.11], ['Atta, 5 kg', 0.05], ['Rice, 5 kg', 0.04], ['Cooking oil, 1 L', 0.07], ['Tea, 500 g', 0.05]] as const;
const TEAM: readonly (readonly [string, readonly (readonly [string, number, number])[]])[] = [
  ['Baner', [['Asha', 9, 17], ['Joel', 10, 18], ['Zoya', 14, 22], ['Imran', 16, 22]]],
  ['Kothrud', [['Meera', 9, 17], ['Kabir', 12, 20], ['Tara', 14, 22], ['Nikhil', 17, 22]]],
  ['FC Road', [['Farah', 9, 17], ['Dev', 12, 20], ['Leela', 14, 22], ['Sam', 17, 22]]],
  ['Viman Nagar', [['Ritu', 9, 17], ['Omar', 13, 21], ['Nina', 14, 22]]],
];
export function demoDay(day: string): StoreDayData {
  let seed = [...day].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261) >>> 0;
  const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const open = 540, now = day === TODAY ? 940 : 1320, week = [1.25, 0.85, 0.9, 0.95, 1, 1.05, 1.3][new Date(day).getUTCDay()]!;
  const size = [1.12, 1, 0.92, 0.74], usual: Record<string, number[][]> = {}, all: Bill[] = [], stock: Stock[] = [];
  TEAM.forEach(([shop], s) => {
    const base = 6900 * size[s]! * week, today = [1.12, 1.04, 0.93, 1.02][s]! * (0.95 + rnd() * 0.1), sold = new Map<string, number>();
    usual[shop] = Array.from({ length: 8 }, (_, w) => SHAPE.map((v) => Math.round(base * v * (0.77 + w * 0.05 + rnd() * 0.12))));
    SHAPE.forEach((v, i) => {
      const slot = base * v * today * (0.94 + rnd() * 0.12);
      for (let left = slot; left > 0;) {
        const back = rnd() < 0.012, amount = Math.round(back ? 60 + rnd() * 240 : 70 + rnd() ** 2 * 1100), pay = rnd();
        const items = ITEMS.filter(([, p]) => rnd() < p).map(([name]) => [name, rnd() < 0.75 ? 1 : 2] as const);
        all.push({ id: '', shop, at: open + i * HALF + Math.floor((1 - left / slot) * HALF), amount: back ? -amount : amount, pay: pay < 0.54 ? 'upi' : pay < 0.8 ? 'cash' : 'card', items: back ? [] : items });
        if (!back) items.forEach(([name, n]) => sold.set(name, (sold.get(name) ?? 0) + n));
        left -= amount;
      }
    });
    ITEMS.forEach(([item], i) => {
      const n = sold.get(item) ?? 0, tight = ({ 'Baner3': 0.62, 'FC Road0': 0.8, 'Kothrud5': 0.86, 'Viman Nagar1': 0.9 } as Record<string, number>)[shop + i];
      stock.push({ id: `${shop}-${i}`, item, shop, usual: Math.round(n * 0.95), had: Math.round(n * (tight ?? 1.35 + rnd() * 0.5)) - (i === 0 && !tight ? 30 : 0), comes: i === 0 && !tight ? [{ at: 990, qty: 40 }] : undefined });
    });
  });
  return {
    day, now, open, close: 1320, usual, stock,
    // on a day that is over three drawers have been counted, one is still open
    shops: TEAM.map(([name], s) => { const float = [8000, 6000, 6000, 5000][s]!; return { id: name, name, float, counted: day === TODAY || s === 3 ? undefined : float + sum(all.filter((b) => b.shop === name && b.pay === 'cash').map((b) => b.amount)) - [0, 240, 0][s]! }; }),
    bills: all.sort((a, b) => a.at - b.at).map((b, i) => ({ ...b, id: `B-${4201 + i}` })).filter((b) => b.at <= now),
    shifts: TEAM.flatMap(([shop, people]) => people.map(([who, from, to]) => ({ id: `${shop}-${who}`, who, shop, from: from * 60, to: to * 60 }))),
  };
}

const ring = 'rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring';
/** Label, time and action. The middle is the same stretch of the day in every row; on a phone it goes under the other two. */
const ROW = 'grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 @3xl/page:grid-cols-[10rem_minmax(0,1fr)_8.5rem] @3xl/page:gap-x-6';
const TIME = 'relative order-last col-span-2 @3xl/page:order-none @3xl/page:col-span-1';
const Warn = ({ children }: { children: React.ReactNode }) => <span className="inline-flex items-center gap-1 text-warning"><AlertIcon className="size-3.5 shrink-0" />{children}</span>;
const Line = ({ at }: { at: number }) => <span aria-hidden className="pointer-events-none absolute inset-y-0 z-10 w-px bg-foreground/35" style={{ insetInlineStart: `${at}%` }} />;

/** The day of one shop or of all of them, on one clock. Drag it back and every number on the page is the one of that hour. */
export default function StoreDay({ data: given, perPerson = 30, onDay, onAct }: {
  /** Leave it out to see the demo. A new object replaces what is on screen. */
  data?: StoreDayData;
  /** Bills one person can take in an hour. */
  perPerson?: number;
  /** Called with yyyy-mm-dd when somebody goes to another day. Without it there are no arrows. */
  onDay?: (day: string) => void;
  onAct?: (act: StoreAct) => void;
}) {
  const id = React.useId(), paper = React.useRef<HTMLDivElement>(null);
  const [demoOn, setDemoOn] = React.useState(TODAY);
  const data = React.useMemo(() => given ?? demoDay(demoOn), [given, demoOn]);
  const { day, now, open, close, bills, shops } = data;
  const [shopId, setShopId] = React.useState('all');
  const [back, setBack] = React.useState<number>();
  const [find, setFind] = React.useState('');
  const [rowsShown, setRowsShown] = React.useState(6);
  const [shopsShown, setShopsShown] = React.useState(8);
  const [counts, setCounts] = React.useState<Record<string, number | null>>({});
  const [list, setList] = React.useState<{ title: string; pay?: Pay; back?: boolean; item?: string }>();
  const [look, setLook] = React.useState('');
  const [mine, setMine] = React.useState<{ of: StoreDayData; shifts: readonly Shift[]; stock: readonly Stock[]; closed: Record<string, number> }>();
  // what was decided here stays until your data comes back with it
  const local = mine?.of === data ? mine : { of: data, shifts: data.shifts, stock: data.stock, closed: Object.fromEntries(shops.filter((s) => s.counted !== undefined).map((s) => [s.id, s.counted!])) };
  const { shifts, stock, closed } = local, told = React.useRef(new Map<string, number>());
  const change = (to: Partial<typeof local>) => setMine({ ...local, ...to });

  const shop = shops.find((s) => s.id === shopId), chosen = shop ? [shop] : shops;
  const at = Math.min(now, back ?? now), live = at === now, over = at >= close, uncounted = chosen.filter((s) => closed[s.id] === undefined), x = (t: number) => ((Math.max(open, Math.min(close, t)) - open) / (close - open)) * 100;
  const weekday = formatDay(day, { weekday: 'long' }), n = Math.ceil((close - open) / HALF);

  const byShop = React.useMemo(() => { const m = new Map<string, Bill[]>(shops.map((s) => [s.id, []])); for (const b of bills) m.get(b.shop)?.push(b); return m; }, [bills, shops]);
  /** Everything the page says about some shops at this time. */
  const read = (ids: readonly string[]) => {
    const mineOnly = ids.length === 1 ? (byShop.get(ids[0]!) ?? []) : bills, seen = mineOnly.filter((b) => b.at <= at);
    const lists = ids.map((s) => data.usual[s] ?? []), weeks = Array.from({ length: Math.max(0, ...lists.map((l) => l.length)) }, (_, w) => Array.from({ length: n }, (_, i) => sum(lists.map((l) => l[w]?.[i] ?? 0))));
    const day = usualDay(weeks, n), mids = day.map((d) => d.mid), whole = sum(mids), done = doneBy(mids, open, at), sold = sum(seen.map((b) => b.amount)), speed = pace(sold, done, whole);
    return { all: mineOnly, seen, weeks: weeks.length, day, mids, whole, done, sold, speed, end: sold + (whole - done) * speed };
  };
  const total = read(chosen.map((s) => s.id));
  const each = shops.map((s) => {
    const r = read([s.id]), got = halves(r.seen, open, close), average = r.seen.length ? r.sold / r.seen.length : 0;
    const hours = Array.from({ length: Math.ceil(n / 2) }, (_, i) => {
      const from = open + i * 60, usual = (r.mids[2 * i] ?? 0) + (r.mids[2 * i + 1] ?? 0), rest = doneBy(r.mids, open, from + 60) - doneBy(r.mids, open, Math.max(from, at));
      const real = (got[2 * i] ?? 0) + (got[2 * i + 1] ?? 0);
      return { real, usual, all: real + (from + 60 > at ? rest * r.speed : 0) };
    });
    const people = shifts.filter((p) => p.shop === s.id), staff = counter(people, hours.map((h) => (average ? h.all / average : 0)), open, perPerson), gap = average && at < close ? gaps(staff, at) : [];
    const known = new Map<number, number>(), share = (t: number) => { let v = known.get(t); if (v === undefined) known.set(t, (v = r.whole ? doneBy(r.mids, open, t) / r.whole : (t - open) / (close - open))); return v; };
    return { shop: s, ...r, hours, people, staff, gap, share, stays: gap[0] && whoStays(people, gap[0], at) };
  });
  const one = each.find((e) => e.shop === shop), ranked = [...each].sort((a, b) => b.gap.length - a.gap.length), shares = new Map(each.map((e) => [e.shop.id, e.share])), tallest = Math.max(1, ...each.flatMap((e) => e.hours.map((h) => Math.max(h.all, h.usual))));

  const soldOf = React.useMemo(() => {
    const m = new Map<string, { at: number; qty: number }[]>();
    for (const b of bills) for (const [item, qty] of b.items) { const k = `${b.shop}|${item}`; m.get(k)?.push({ at: b.at, qty }) ?? m.set(k, [{ at: b.at, qty }]); }
    return m;
  }, [bills]);
  const shelves = stock.filter((s) => shares.has(s.shop)).map((s) => ({ s, ...shelf(s, soldOf.get(`${s.shop}|${s.item}`) ?? [], at, open, close, shares.get(s.shop)!) }));
  const nameOf = (s: string) => shops.find((x) => x.id === s)?.name ?? s;
  const here = shelves.filter((r) => !shop || r.s.shop === shop.id).sort((a, b) => (a.out ?? 9999) - (b.out ?? 9999) || b.s.usual - a.s.usual);
  const soon = here.filter((r) => r.out !== undefined), q = find.trim().toLowerCase(), items = here.filter((r) => !q || `${r.s.item} ${nameOf(r.s.shop)}`.toLowerCase().includes(q));

  const stay = (s: Shift, until: number) => { change({ shifts: shifts.map((p) => (p.id === s.id ? { ...p, to: until } : p)) }); };
  const tell = (s: Shift, until = s.to) => { if ((told.current.get(s.id) ?? data.shifts.find((p) => p.id === s.id)?.to) === until) return; told.current.set(s.id, until); onAct?.({ kind: 'shift', shift: s.id, until }); };
  const ask = (s: Shift, until: number) => { stay(s, until); tell(s, until); toast.success(`${s.who} stays until ${clock(until)}`, nameOf(s.shop)); };
  const refill = (r: (typeof shelves)[number]) => {
    const need = Math.max(5, Math.ceil((r.lack * 1.1) / 5) * 5), from = shelves.filter((o) => o.s.item === r.s.item && o.s.shop !== r.s.shop && o.spare >= Math.min(need, 5)).sort((a, b) => b.spare - a.spare)[0];
    return { from, qty: from ? Math.min(need, from.spare) : need };
  };
  const fill = (r: (typeof shelves)[number]) => {
    const { from, qty } = refill(r), add = (s: Stock, t: number, by: number) => ({ ...s, comes: [...(s.comes ?? []), { at: t, qty: by }] });
    change({ stock: stock.map((s) => (s.id === r.s.id ? add(s, Math.min(close, now + 45), qty) : s.id === from?.s.id ? add(s, now, -qty) : s)) });
    if (from) onAct?.({ kind: 'bring', item: r.s.item, qty, from: from.s.shop, to: r.s.shop }); else onAct?.({ kind: 'order', item: r.s.item, qty, to: r.s.shop });
    toast.success(from ? `${qty} on the way to ${nameOf(r.s.shop)}` : `${qty} ordered for ${nameOf(r.s.shop)}`, r.s.item);
  };

  // the curve
  const got = halves(total.seen, open, close), lastHour = sum(total.seen.filter((b) => b.at > at - 60).map((b) => b.amount)), rolling = (sum(total.seen.filter((b) => b.at > at - HALF).map((b) => b.amount)) * HALF) / Math.max(15, Math.min(HALF, at - open));
  const mid = (i: number) => open + i * HALF + HALF / 2, top = Math.max(1, rolling, ...got, ...total.day.map((d) => Math.max(d.hi, d.mid * total.speed))) * 1.08;
  const pt = (t: number, v: number): [number, number] => [x(t) * 10, 200 - (Math.max(0, v) / top) * 200];
  const edge = (v: number[]) => [pt(open, v[0] ?? 0), ...v.map((y, i) => pt(mid(i), y)), pt(close, v.at(-1) ?? 0)];
  const past = got.filter((_, i) => open + (i + 1) * HALF <= at), line = at > open ? [pt(open, past[0] ?? rolling), ...past.map((v, i) => pt(mid(i), v)), pt(at, rolling)] : [];
  const ahead = total.mids.map((v, i) => [mid(i), v * total.speed] as const).filter(([t]) => t > at + 10), rest = ahead.length ? [pt(at, rolling), ...ahead.map(([t, v]) => pt(t, v)), pt(close, ahead.at(-1)![1])] : [];
  const after = live ? [] : halves(total.all, open, close).map((v, i) => [mid(i), v] as const).filter(([t]) => t > at && t <= now);
  const usualHour = total.done - doneBy(total.mids, open, at - 60);
  const above = total.sold - total.done, same = Math.abs(above) < total.done / 100, percent = (v: number, of: number) => { const p = Math.round((v / of - 1) * 100); return p ? `${Math.abs(p)}% ${p > 0 ? 'over' : 'under'} usual` : 'as usual'; };

  // the receipt
  const cash = sum(total.seen.filter((b) => b.pay === 'cash').map((b) => b.amount)), returns = total.seen.filter((b) => b.amount < 0);
  const should = shop ? shop.float + cash : 0, key = `${day}|${shopId}`, counted = shop && (closed[shop.id] ?? counts[key]), off = typeof counted === 'number' ? counted - Math.round(should) : undefined;
  const offBy = (v: number) => (v ? `${money(Math.abs(v))} ${v < 0 ? 'short' : 'over'}` : 'Exactly right'), title = shop?.name ?? (shops.length === 1 ? shops[0]!.name : `All ${shops.length} shops`);
  const cashOf = (s: Shop) => s.float + sum(byShop.get(s.id)!.filter((b) => b.pay === 'cash').map((b) => b.amount));
  const share = async () => {
    const text = [`${title}, ${formatDay(day, { weekday: 'long', day: 'numeric', month: 'long' })}, until ${clock(at)}`, `Sold ${money(total.sold)} in ${plural(total.seen.length, 'bill')}`, ...PAYS.map(([p, name]) => `${name} ${money(sum(total.seen.filter((b) => b.pay === p).map((b) => b.amount)))}`), ...(off === undefined ? [] : [`Cash drawer: ${offBy(off).toLowerCase()}`])].join('\n');
    try { if (navigator.share) await navigator.share({ text }); else { await navigator.clipboard.writeText(text); toast.success('Copied', 'Paste it into a message.'); } }
    catch (e) { if ((e as Error).name !== 'AbortError') toast.error('Could not share it', 'Print it instead.'); }
  };
  const found = list ? total.seen.filter((b) => (!list.pay || b.pay === list.pay) && (!list.back || b.amount < 0) && (!list.item || b.items.some(([i]) => i === list.item)) && (!look.trim() || `${b.id} ${nameOf(b.shop)} ${b.amount}`.toLowerCase().includes(look.trim().toLowerCase()))).reverse() : [];
  const save = () => {
    const a = document.createElement('a'), rows = [['Bill', 'Shop', 'Time', 'Paid with', 'Amount'], ...found.map((b) => [b.id, nameOf(b.shop), clock(b.at), PAYS.find(([p]) => p === b.pay)![1], b.amount])];
    a.href = URL.createObjectURL(new Blob([rows.map((r) => r.map(csvCell).join(',')).join('\r\n')], { type: 'text/csv' }));
    a.download = `bills-${day}.csv`; a.click(); URL.revokeObjectURL(a.href);
  };
  const show = (l: NonNullable<typeof list>) => { setLook(''); setList(l); };
  const go = (to: string) => { if (!given) setDemoOn(to); setBack(undefined); onDay?.(to); };
  const pickShop = (s: string) => { setShopId(s); setFind(''); setRowsShown(6); };
  const entry = (label: React.ReactNode, count: number | string, value: number, l: NonNullable<typeof list>) => (
    <button type="button" disabled={!count} onClick={() => show(l)} className={cn('group flex w-full items-baseline gap-2 py-1 text-start disabled:opacity-60', ring)}>
      <span className="group-enabled:group-hover:text-primary group-enabled:group-hover:underline">{label}</span><span className="text-muted-foreground">{count}</span><span className="ms-auto">{money(value)}</span>
    </button>
  );
  const cut = <hr className="my-3 border-t border-dashed border-foreground/25" />;

  return (
    <div className="@container/page min-h-full bg-background text-foreground">
      <Toaster />
      <div className="@6xl/page:grid @6xl/page:min-h-[inherit] @6xl/page:grid-cols-[minmax(0,1fr)_21rem]">
        <div className="min-w-0 px-4 pb-10 pt-6 @3xl/page:px-8">
          <header className="flex h-9 items-center gap-1">
            {(onDay || !given) && <>
              <Button variant="ghost" size="icon-sm" className="-ms-2" aria-label="Day before" onClick={() => go(dayPlus(day, -1))}><ChevronLeftIcon className="rtl:-scale-x-100" /></Button>
              <Button variant="ghost" size="icon-sm" aria-label="Day after" disabled={!given && day >= TODAY} onClick={() => go(dayPlus(day, 1))}><ChevronRightIcon className="rtl:-scale-x-100" /></Button>
            </>}
            <h1 className="ms-1 text-sm font-medium text-muted-foreground">{formatDay(day, { weekday: 'long', day: 'numeric', month: 'long' })}</h1>
          </header>

          <div className="mt-3 max-w-[46ch] text-[1.625rem] font-semibold leading-snug tracking-tight text-pretty @3xl/page:text-[2rem]">
            <Select value={shop ? shop.id : 'all'} onValueChange={pickShop}>
              <SelectTrigger aria-label="Shop" className="inline-flex h-auto w-auto gap-1.5 rounded-none border-0 border-b-2 border-dotted border-primary/50 bg-transparent p-0 text-[length:inherit] text-primary hover:border-primary focus-visible:rounded-md [&>svg]:size-5 [&>svg]:text-primary"><SelectValue /></SelectTrigger>
              <SelectContent className="w-auto"><SelectItem value="all">All {shops.length} shops</SelectItem>{shops.map((s) => <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>)}</SelectContent>
            </Select>
            {total.seen.length ? <> sold <span className="tabular-nums">{short(total.sold)}</span> by {clock(at)}{total.whole > 0 && (same ? <>, about as much as on a usual {weekday}</> : <>, <span className={cn('tabular-nums', above > 0 ? 'text-success' : 'text-destructive')}>{short(Math.abs(above))} {above > 0 ? 'more' : 'less'}</span> than on a usual {weekday}</>)}.</> : <> {shop ? 'has' : 'have'} not sold anything by {clock(at)}.</>}
          </div>
          <p className="mt-3 max-w-[70ch] text-[15px] leading-relaxed text-muted-foreground text-pretty">
            {at < close && total.whole > 0 && <>At this pace the day ends at {short(total.end)}. </>}
            {over && 'The day is over. '}
            {!!soon.length && <>{soon[0]!.s.item} {soon[0]!.left ? `runs out about ${clock(near(soon[0]!.out!))}` : over ? `ran out at ${clock(near(soon[0]!.out!))}` : 'is gone'}{!shop && ` in ${nameOf(soon[0]!.s.shop)}`}{soon.length > 1 && `, and ${plural(soon.length - 1, 'more item')} ${over ? 'ran out' : 'will not last the day'}`}. </>}
            {each.filter((e) => e.gap.length && (!shop || e === one)).slice(0, 2).map((e) => `${one ? 'The shop' : e.shop.name} needs ${e.gap[0]!.more} more at the counter from ${clock(e.gap[0]!.from)} to ${clock(e.gap[0]!.to)}. `)}
            {over && !!uncounted.length && `The cash of ${uncounted.length > 2 ? plural(uncounted.length, 'shop') : uncounted.map((s) => s.name).join(' and ')} is not counted yet.`}
          </p>

          <section aria-label="Sales through the day" className={cn(ROW, 'mt-8 items-start gap-y-4')}>
            <div className="@3xl/page:pt-8">
              <p className="text-xs text-muted-foreground">In the last hour</p>
              <p className="mt-0.5 text-2xl font-semibold tracking-tight tabular-nums">{short(lastHour)}</p>
              {usualHour > 0 && <p className="text-xs text-muted-foreground tabular-nums">usually {short(usualHour)}</p>}
              {live ? <p className="mt-4 hidden text-xs text-muted-foreground @3xl/page:block">Drag the line to look back.</p> : <Button variant="soft" size="xs" className="mt-3 text-accent-foreground" onClick={() => setBack(undefined)}>Back to {clock(now)}</Button>}
            </div>
            <div className={cn(TIME, 'h-60 pt-8')}>
              <svg aria-hidden viewBox="0 0 1000 200" preserveAspectRatio="none" fill="none" strokeLinecap="round" strokeLinejoin="round" className="h-full w-full overflow-visible text-primary rtl:-scale-x-100 [&_path]:[vector-effect:non-scaling-stroke]">
                {total.weeks > 0 && <path d={`${smoothPath(edge(total.day.map((d) => d.hi)))} L${smoothPath(edge(total.day.map((d) => d.lo)).reverse()).slice(1)}Z`} className="fill-muted-foreground/15" />}
                {after.length > 1 && <path d={smoothPath([pt(at, rolling), ...after.map(([t, v]) => pt(t, v))])} stroke="currentColor" strokeOpacity={0.35} strokeWidth={2} />}
                {rest.length > 1 && total.whole > 0 && <path d={smoothPath(rest)} stroke="currentColor" strokeWidth={2} strokeDasharray="1 6" />}
                {line.length > 1 && <><path d={`${smoothPath(line)} L${line.at(-1)![0]},200 L0,200Z`} className="fill-primary/12" /><path d={smoothPath(line)} stroke="currentColor" strokeWidth={2.5} /></>}
              </svg>
              <span aria-hidden className="absolute inset-x-0 bottom-0 border-t" />
              <Line at={x(at)} />
              <input type="range" min={open} max={close} step={5} value={at} aria-label="Time of day" aria-valuetext={`${clock(at)}, ${money(total.sold)} sold`} onChange={(e) => { const t = Math.min(now, +e.target.value); setBack(t === now ? undefined : t); }} className="peer absolute inset-y-0 -inset-x-2 z-20 w-[calc(100%+1rem)] cursor-ew-resize touch-pan-y opacity-0" />
              <span aria-hidden className="pointer-events-none absolute top-0 z-10 -translate-x-1/2 whitespace-nowrap rounded-md bg-foreground px-2 py-1 text-xs font-medium tabular-nums text-background ring-ring ring-offset-2 ring-offset-background peer-focus-visible:ring-2 rtl:translate-x-1/2" style={{ insetInlineStart: `clamp(1.75rem, ${x(at)}%, calc(100% - 1.75rem))` }}>{clock(at)}</span>
              {line.length > 0 && <span aria-hidden className="pointer-events-none absolute z-10 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary ring-[3px] ring-background rtl:translate-x-1/2" style={{ insetInlineStart: `${x(at)}%`, top: `calc(2rem + (100% - 2rem) * ${line.at(-1)![1] / 200})` }} />}
            </div>
            <div className="text-end @3xl/page:pt-8 @3xl/page:text-start">
              <p className="text-xs text-muted-foreground">{over ? 'The whole day' : 'By closing'}</p>
              <p className="mt-0.5 text-2xl font-semibold tracking-tight tabular-nums">{short(at < close ? total.end : total.sold)}</p>
              {total.whole > 0 && <p className="text-xs text-muted-foreground tabular-nums">usually {short(total.whole)}</p>}
            </div>
          </section>
          <div className={cn(ROW, 'text-xs text-muted-foreground')}>
            <span className="hidden @3xl/page:block" />
            <div aria-hidden className={cn(TIME, 'mt-1.5 h-5 tabular-nums')}>{Array.from({ length: Math.floor((close - open) / 180) + 1 }, (_, i) => open + i * 180).map((t) => <span key={t} className={cn('absolute whitespace-nowrap', t > open && '-translate-x-1/2 rtl:translate-x-1/2')} style={{ insetInlineStart: `${x(t)}%` }}>{clock(t)}</span>)}</div>
          </div>
          <div className={cn(ROW, 'mt-1.5 text-xs text-muted-foreground')}>
            <span className="hidden @3xl/page:block" />
            <p className={cn(TIME, 'flex flex-wrap gap-x-5 gap-y-1')}>
              <span className="flex items-center gap-2"><span className="h-0.5 w-4 rounded-full bg-primary" />Sales each half hour</span>
              {total.weeks > 0 && <span className="flex items-center gap-2"><span className="h-2.5 w-4 rounded-[2px] bg-muted-foreground/20" />The last {total.weeks} {weekday}s</span>}
              {at < close && total.whole > 0 && <span className="flex items-center gap-2"><span className="w-4 border-t-2 border-dotted border-primary" />Expected</span>}
            </p>
          </div>

          <section aria-labelledby={`${id}-who`} className="mt-10">
            <h2 id={`${id}-who`} className="flex items-baseline gap-3 border-b pb-2.5 text-base font-semibold tracking-tight">{one ? 'At the counter' : 'Shops'}{one && <button type="button" onClick={() => pickShop('all')} className={cn('text-xs font-medium text-primary hover:underline', ring)}>All shops</button>}</h2>
            {!one && ranked.slice(0, shopsShown).map((e) => (
              <div key={e.shop.id} className={cn(ROW, 'border-b')}>
                <div className="py-2.5">
                  <button type="button" onClick={() => pickShop(e.shop.id)} className={cn('block max-w-full truncate text-sm font-medium hover:text-primary hover:underline', ring)}>{e.shop.name}</button>
                  <p className="text-xs text-muted-foreground tabular-nums">{short(e.sold)}{e.done > 0 && <>, <span className={e.sold >= e.done ? 'text-success' : 'text-destructive'}>{percent(e.sold, e.done)}</span></>}</p>
                </div>
                <div className={cn(TIME, 'flex h-16 items-end gap-[3px] pb-2 pt-3 @3xl/page:h-full')} role="img" aria-label={`${e.shop.name}, sales by hour: ${e.hours.map((h, i) => (open + i * 60 < at ? `${clock(open + i * 60)} ${short(h.real)}` : '')).filter(Boolean).join(', ')}`}>
                  {e.hours.map((h, i) => {
                    const t = open + i * 60, few = e.gap.find((g) => g.from <= t && g.to > t);
                    return (
                      <span key={t} className="relative flex h-full flex-1 items-end justify-center">
                        <span className={cn('relative w-full overflow-hidden rounded-t-[3px]', few ? 'bg-warning/35' : 'bg-primary/20')} style={{ height: `${(Math.max(0, h.all) / tallest) * 100}%` }}><span className="absolute inset-x-0 bottom-0 bg-primary" style={{ height: `${h.all > 0 ? (Math.max(0, h.real) / h.all) * 100 : 0}%` }} /></span>
                        <span className="absolute h-0.5 w-full bg-foreground/45" style={{ bottom: `${(h.usual / tallest) * 100}%` }} />
                      </span>
                    );
                  })}
                  <Line at={x(at)} />
                </div>
                <div className="grid justify-items-end gap-1 justify-self-end py-2.5 text-end text-xs @3xl/page:justify-items-start @3xl/page:justify-self-start @3xl/page:text-start">
                  {over ? null : e.gap[0] ? <><Warn>{e.gap[0].more} short from {clock(e.gap[0].from)}</Warn>{!live ? null : e.stays ? <Button variant="soft" size="xs" className="text-accent-foreground" onClick={() => ask(e.stays!, e.gap[0]!.to)}>Ask {e.stays.who} to stay</Button> : <span className="text-muted-foreground">Call someone in</span>}</> : e.people.length ? <span className="text-muted-foreground">Enough people</span> : null}
                </div>
              </div>
            ))}
            {!one && ranked.length > shopsShown && <Button variant="ghost" size="sm" className="-ms-3 mt-2" onClick={() => setShopsShown(shopsShown + 20)}>Show {Math.min(20, ranked.length - shopsShown)} more</Button>}
            {!shops.length && <p className="py-8 text-sm text-muted-foreground">No shops yet.</p>}
            {!one && !!shops.length && <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted-foreground"><span className="flex items-center gap-2"><span className="h-0.5 w-4 bg-foreground/45" />Usual for the hour</span>{!over && <span className="flex items-center gap-2"><span className="size-2.5 rounded-[2px] bg-primary/20" />Expected</span>}{each.some((e) => e.gap.length) && <span className="flex items-center gap-2"><span className="size-2.5 rounded-[2px] bg-warning/35" />Too few people</span>}</p>}
            {one && !one.people.length && <p className="py-8 text-sm text-muted-foreground">Nobody is down for the counter today.</p>}
            {one && !!one.people.length && (
              <>
                <div className={cn(ROW, 'border-b')}>
                  <p className="py-2.5 text-sm font-medium">People<span className="block text-xs font-normal text-muted-foreground">for each hour</span></p>
                  <div aria-hidden className={cn(TIME, 'flex h-9 items-center text-center text-xs tabular-nums @3xl/page:h-full')}>{one.staff.map((h) => { const few = at < close && h.at + 60 > at && one.gap.some((g) => g.from <= h.at && g.to > h.at); return <span key={h.at} className={cn('flex h-full flex-1 items-center justify-center', few && 'bg-warning/15 font-semibold')}>{h.have}{few && <span className="text-warning">+{h.need - h.have}</span>}</span>; })}<Line at={x(at)} /></div>
                  <p className="text-xs">{over ? null : one.gap[0] ? <Warn>{one.gap[0].more} short from {clock(one.gap[0].from)}</Warn> : <span className="text-muted-foreground">Enough people</span>}</p>
                </div>
                {one.people.map((p) => (
                  <div key={p.id} className={cn(ROW, 'border-b')}>
                    <p className="py-2 text-sm font-medium">{p.who}<span className="block text-xs font-normal text-muted-foreground tabular-nums">{clock(p.from)} to {clock(p.to)}</span></p>
                    <div className={cn(TIME, 'h-12 @3xl/page:h-full')}>
                      {one.gap.map((g) => <span key={g.from} aria-hidden className="absolute inset-y-0 bg-warning/15" style={{ insetInlineStart: `${x(g.from)}%`, width: `${x(g.to) - x(g.from)}%` }} />)}
                      <span aria-hidden className="absolute inset-y-2.5 overflow-hidden rounded-md bg-primary/20" style={{ insetInlineStart: `${x(p.from)}%`, width: `${x(p.to) - x(p.from)}%` }}><span className="absolute inset-y-0 start-0 bg-primary/35" style={{ width: `${Math.max(0, Math.min(1, (at - p.from) / (p.to - p.from))) * 100}%` }} /></span>
                      <Line at={x(at)} />
                      {live && p.to > now && <>
                        <input type="range" min={open} max={close} step={30} value={p.to} aria-label={`${p.who} works until`} aria-valuetext={clock(p.to)} onChange={(e) => stay(p, Math.max(Math.ceil((now + 1) / 30) * 30, p.from + 60, +e.target.value))} onPointerUp={() => tell(p)} onKeyUp={() => tell(p)} onBlur={() => tell(p)}
                          className="peer pointer-events-none absolute inset-y-0 -inset-x-3 z-20 h-full w-[calc(100%+1.5rem)] touch-pan-y appearance-none bg-transparent opacity-0 [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-12 [&::-moz-range-thumb]:w-6 [&::-moz-range-thumb]:cursor-ew-resize [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-12 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:cursor-ew-resize [&::-webkit-slider-thumb]:appearance-none" />
                        <span aria-hidden className="pointer-events-none absolute inset-y-2.5 w-1.5 -translate-x-full rounded-full bg-primary ring-ring ring-offset-2 ring-offset-background peer-focus-visible:ring-2 rtl:translate-x-full" style={{ insetInlineStart: `${x(p.to)}%` }} />
                      </>}
                    </div>
                    <div className="justify-self-end @3xl/page:justify-self-start">{live && one.stays?.id === p.id && <Button variant="soft" size="xs" className="text-accent-foreground" onClick={() => ask(p, one.gap[0]!.to)}>Stay to {clock(one.gap[0]!.to)}</Button>}</div>
                  </div>
                ))}
                {live && now < close && <p className="mt-2 text-xs text-muted-foreground">Pull the end of a shift to change it.</p>}
              </>
            )}
          </section>

          <section aria-labelledby={`${id}-stock`} className="mt-10">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-2.5">
              <h2 id={`${id}-stock`} className="text-base font-semibold tracking-tight">On the shelf {!!soon.length && <span className="ms-1 text-sm font-normal text-muted-foreground">{soon.length} {over ? 'ran out' : 'will not last the day'}</span>}</h2>
              <SearchInput value={find} onValueChange={setFind} placeholder="Find an item" aria-label="Find an item" className="w-full @xl/page:w-56" />
            </div>
            {items.slice(0, rowsShown).map((r) => {
              const most = Math.max(1, ...r.points.map((p) => p[1])), y = (v: number) => 40 - (v / most) * 38, draw = (ps: [number, number][]) => ps.map(([t, v], i) => `${i ? 'L' : 'M'}${(x(t) * 10).toFixed(1)},${y(v).toFixed(1)}`).join('');
              const was = r.points.filter((p) => p[0] <= at), will = r.points.filter((p) => p[0] >= at), out = r.out !== undefined, to = out && live && !over ? refill(r) : undefined, next = r.s.comes?.find((c) => c.at > at && c.qty > 0), endX = out ? x(r.out!) : 0;
              return (
                <div key={r.s.id} className={cn(ROW, 'border-b')}>
                  <div className="min-w-0 py-2.5">
                    <button type="button" onClick={() => show({ title: r.s.item, item: r.s.item })} className={cn('block max-w-full truncate text-sm font-medium hover:text-primary hover:underline', ring)}>{r.s.item}</button>
                    <p className="truncate text-xs text-muted-foreground tabular-nums">{r.left ? `${r.left} left` : 'None left'}{!shop && `, ${nameOf(r.s.shop)}`}</p>
                  </div>
                  <div className={cn(TIME, 'h-12 py-1.5 @3xl/page:h-full')}>
                    <svg aria-hidden viewBox="0 0 1000 40" preserveAspectRatio="none" className="h-full w-full rtl:-scale-x-100 [&_path]:[vector-effect:non-scaling-stroke]">
                      <path d={`${draw(was)}L${x(at) * 10},40L0,40Z`} className="fill-primary/35" />
                      {will.length > 1 && <path d={`${draw(will)}L1000,40L${x(at) * 10},40Z`} className={out ? 'fill-warning/40' : 'fill-primary/15'} />}
                    </svg>
                    <span aria-hidden className="absolute inset-x-0 bottom-1.5 border-t" />
                    <Line at={x(at)} />
                    {/* where it runs out, or as far right as there is room */}
                    {out && <span className="absolute top-0.5 z-10 w-34 whitespace-nowrap text-xs" style={{ insetInlineStart: `min(${endX}% + 0.5rem, 100% - 8.5rem)` }}><Warn>{r.left ? `Gone about ${clock(near(r.out!))}` : `Gone since ${clock(Math.round(r.out!))}`}</Warn></span>}
                  </div>
                  <div className="justify-self-end py-2 text-end text-xs @3xl/page:justify-self-start @3xl/page:text-start">
                    {to ? <><Button variant="soft" size="xs" className="text-accent-foreground" aria-label={`${to.from ? 'Bring' : 'Order'} ${to.qty} ${r.s.item} for ${nameOf(r.s.shop)}`} onClick={() => fill(r)}>{to.from ? 'Bring' : 'Order'} {to.qty}</Button>{to.from && <span className="mt-0.5 block text-muted-foreground">from {nameOf(to.from.s.shop)}</span>}</> : !out && at < close && <span className="text-muted-foreground">{next ? `${next.qty} more at ${clock(next.at)}` : 'Lasts the day'}</span>}
                  </div>
                </div>
              );
            })}
            {!items.length && <p className="py-8 text-sm text-muted-foreground">{q ? `Nothing matches "${find}".` : 'No items to watch yet.'}</p>}
            {items.length > rowsShown && <Button variant="ghost" size="sm" className="-ms-3 mt-2" onClick={() => setRowsShown(rowsShown + 20)}>Show {Math.min(20, items.length - rowsShown)} more</Button>}
          </section>
        </div>

        <aside aria-label="Receipt of the day" className="bg-muted px-4 pb-10 pt-8 @3xl/page:px-8 @6xl/page:px-7">
          <div className="mx-auto max-w-80 @6xl/page:sticky @6xl/page:top-8">
            <div aria-hidden className="relative z-10 h-2 rounded-full bg-foreground/80 shadow-sm" />
            <div className="-mt-1 overflow-hidden px-3 pb-3">
              <div key={key} className="drop-shadow-md transition-transform duration-(--dur-slow) ease-out starting:-translate-y-1/2">
                <div ref={paper} className="bg-background px-5 pb-8 pt-7 text-[13px] tabular-nums text-foreground [mask:conic-gradient(from_-45deg_at_bottom,transparent,#000_1deg_89deg,transparent_90deg)_50%/12px_100%] dark:bg-secondary">
                  <div className="text-center"><p className="text-base font-semibold">{title}</p><p className="mt-0.5 text-xs text-muted-foreground">{formatDay(day, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}, until {clock(at)}</p></div>
                  {cut}
                  {PAYS.map(([p, name]) => { const of = total.seen.filter((b) => b.pay === p); return <React.Fragment key={p}>{entry(name, of.length, sum(of.map((b) => b.amount)), { title: name, pay: p })}</React.Fragment>; })}
                  {!!returns.length && <p className="pt-1 text-xs text-muted-foreground"><button type="button" onClick={() => show({ title: 'Money given back', back: true })} className={cn('underline decoration-dotted underline-offset-2 hover:text-foreground', ring)}>{money(-sum(returns.map((b) => b.amount)))} given back</button> is taken off</p>}
                  {cut}
                  <button type="button" disabled={!total.seen.length} onClick={() => show({ title: 'All bills' })} className={cn('group flex w-full items-baseline justify-between text-start', ring)}><span className="font-semibold">Sold</span><span className="text-xl font-semibold tracking-tight group-hover:text-primary">{money(total.sold)}</span></button>
                  <p className="mt-0.5 text-xs text-muted-foreground">{plural(total.seen.length, 'bill')}{!!total.seen.length && `, ${money(total.sold / total.seen.length)} on average`}</p>
                  {cut}
                  {shop ? (
                    <>
                      <p className="flex justify-between py-1"><span>In the drawer at opening</span><span>{money(shop.float)}</span></p>
                      <p className="flex justify-between py-1 font-medium"><span>Should be there now</span><span>{money(should)}</span></p>
                      {off === undefined ? <p className="hidden py-1 print:block">Counted: ____________</p> : <p className="flex justify-between py-1"><span>Counted</span><span>{money(counted!)}</span></p>}
                      {off !== undefined && <p className={cn('flex items-center justify-end gap-1.5 py-1 font-medium', off ? 'text-destructive' : 'text-success')}>{off ? <AlertIcon className="size-3.5" /> : <CheckCircleIcon className="size-3.5" />}{offBy(off)}</p>}
                      {closed[shop.id] !== undefined && <p className="mx-auto mt-4 w-fit -rotate-6 rounded-md border-2 border-success px-3 py-1 text-sm font-semibold text-success">Closed</p>}
                    </>
                  ) : shops.slice(0, 12).map((s) => (
                    <p key={s.id} className="flex items-center justify-between gap-2 py-1"><span className="truncate">{s.name} drawer</span>{closed[s.id] === undefined ? <button type="button" onClick={() => pickShop(s.id)} className={cn('text-primary hover:underline print:hidden', ring)}>Count</button> : <span className={closed[s.id] === Math.round(cashOf(s)) ? 'text-success' : 'text-destructive'}>{offBy(closed[s.id]! - Math.round(cashOf(s)))}</span>}</p>
                  ))}
                  {!shop && shops.length > 12 && <p className="pt-1 text-xs text-muted-foreground">and {shops.length - 12} more shops</p>}
                </div>
              </div>
            </div>
            <div className="mt-3 grid gap-3 px-3">
              {shop && live && closed[shop.id] === undefined && <>
                <label htmlFor={`${id}-cash`} className="text-[13px] font-medium">Cash you counted</label>
                <CurrencyInput id={`${id}-cash`} value={counts[key] ?? null} onValueChange={(v) => setCounts({ ...counts, [key]: v })} className="-mt-1.5" />
                {now < close - 60 ? <p className="text-xs text-muted-foreground">You can close the shop from {clock(close - 60)}.</p> : <Button disabled={off === undefined} onClick={() => { change({ closed: { ...closed, [shop.id]: counted as number } }); onAct?.({ kind: 'close', shop: shop.id, counted: counted as number, short: Math.max(0, -off!) }); toast.success(`${shop.name} is closed for the day`, offBy(off!)); }}>Close {shop.name} for the day</Button>}
              </>}
              <div className="flex gap-2"><Button variant="ghost" size="sm" className="flex-1" onClick={() => void share()}><ShareIcon />Share</Button><Button variant="ghost" size="sm" className="flex-1" onClick={() => paper.current && printElement(paper.current, { paper: 'receipt', margin: 4, title: `${title} ${day}` })}><PrinterIcon />Print</Button></div>
            </div>
          </div>
        </aside>
      </div>

      <Drawer open={!!list} onOpenChange={(o) => !o && setList(undefined)} side="right" title={list?.title ?? ''} description={`${title}, until ${clock(at)}`}>
        <div className="flex gap-2"><SearchInput value={look} onValueChange={setLook} placeholder="Bill, shop or amount" aria-label="Find a bill" className="flex-1" /><Button variant="ghost" size="icon" aria-label="Export" disabled={!found.length} onClick={save}><DownloadIcon /></Button></div>
        <p className="mt-4 flex justify-between text-sm font-medium tabular-nums"><span>{plural(found.length, 'bill')}</span><span>{money(sum(found.map((b) => b.amount)))}</span></p>
        <ul className="mt-2 divide-y border-t text-sm tabular-nums">
          {found.slice(0, 100).map((b) => <li key={b.id} className="flex items-baseline justify-between gap-3 py-2.5"><span className="min-w-0"><span className="block font-medium">{b.id}</span><span className="block truncate text-xs text-muted-foreground">{clock(b.at)}, {nameOf(b.shop)}, {PAYS.find(([p]) => p === b.pay)![1]}</span></span><span className={cn('font-medium', b.amount < 0 && 'text-destructive')}>{money(b.amount)}</span></li>)}
        </ul>
        {found.length > 100 && <p className="py-3 text-xs text-muted-foreground">The newest 100 are shown. Export has all {found.length}.</p>}
        {!found.length && <p className="py-8 text-sm text-muted-foreground">No bill matches.</p>}
      </Drawer>
    </div>
  );
}

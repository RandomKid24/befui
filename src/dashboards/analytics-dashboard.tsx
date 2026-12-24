'use client';

import * as React from 'react';
import { AppContent, AppShell, Topbar } from '@/components/ui/app-shell';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { DateRangePicker } from '@/components/ui/date-picker';
import { Drawer } from '@/components/ui/drawer';
import { dayGap, dayPlus, formatCurrency, formatDay, plural } from '@/components/ui/format';
import { BoxIcon, DownloadIcon, LayoutDashboardIcon, LayoutGridIcon, PackageIcon, PhoneIcon, ReceiptIcon, SendIcon, ShoppingCartIcon, TriangleIcon, UserPlusIcon, UsersIcon, WalletIcon, XIcon } from '@/components/ui/icons';
import { SearchBar } from '@/components/ui/search-bar';
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarHeader, SidebarItem, useSidebar } from '@/components/ui/sidebar';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { Toaster, toast } from '@/components/ui/toast';
import { WidgetBoard, type BoardWidget, type WidgetPlace } from '@/components/ui/widget-board';
import { csvCell } from '@/components/ui/work-screen';
import { cn } from '@/lib/utils';

// Days are '2026-03-14', amounts are in rupees.
export interface Customer { id: string; name: string; /** What sort of customer, such as Cafes or Hotels. The board can be narrowed to one. */ kind: string; phone?: string }
export interface Product { id: string; name: string; cost: number; stock: number; picture?: React.ReactNode }
export interface Order { id: string; /** Local time, '2026-03-14T10:24'. */ at: string; customer: string; items: readonly (readonly [product: string, qty: number, price: number])[]; /** Day it has to be paid by. Leave it out once it is paid. */ due?: string }
export interface AnalyticsData {
  name: string; user: string; today: string;
  customers: readonly Customer[]; products: readonly Product[]; orders: readonly Order[];
  /** Sales wanted this month, and the share of customers who should order more than once. */
  goals: { month: number; again: number };
}
/** What somebody decided on the screen, for your code to do. */
export type AnalyticsAct = { kind: 'remind'; customer: string; orders: string[] } | { kind: 'reorder'; product: string; qty: number };
type Open = { kind: 'customer' | 'product' | 'order'; id: string } | { kind: 'orders' | 'products' | 'customers' | 'due' | 'once' };
interface Row { key: string; name: string; more: string; value: string; bad?: boolean; to?: Open; picture?: React.ReactNode }
interface Page { title: string; more: string; facts?: [string, string][]; heading?: string; rows: Row[]; call?: string; act?: { label: string; done: string; does: AnalyticsAct } }

const WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], FULL = ['Mondays', 'Tuesdays', 'Wednesdays', 'Thursdays', 'Fridays', 'Saturdays', 'Sundays'];
const HOURS = Array.from({ length: 12 }, (_, i) => i + 8);
const sum = (xs: Iterable<number>) => { let t = 0; for (const x of xs) t += x; return t; };
const money = (n: number) => formatCurrency(Math.round(n)), short = (n: number) => formatCurrency(Math.round(n), { compact: true });
const weekday = (day: string) => (new Date(day).getUTCDay() + 6) % 7;
const onDay = (o: Order) => o.at.slice(0, 10);
const toDate = (day: string) => new Date(`${day}T00:00`), toDay = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const change = (now: number, before?: number) => (before ? Math.round((now / before - 1) * 1000) / 10 : undefined);
export const orderValue = (o: Order) => sum(o.items.map(([, qty, price]) => qty * price));

/** All figures from `from` to `to`, both included, for everybody or for one kind of customer. */
export function report(data: AnalyticsData, from: string, to: string, kind?: string) {
  const kindOf = new Map(data.customers.map((c) => [c.id, c.kind])), cost = new Map(data.products.map((p) => [p.id, p.cost])), first = new Map<string, string>();
  const n = Math.max(1, dayGap(from, to) + 1), days = Array.from({ length: n }, () => ({ sales: 0, profit: 0, orders: 0, fresh: 0 }));
  const kinds = new Map<string, { sales: number; profit: number }>(), items = new Map<string, { sold: number; sales: number }>(), buyers = new Map<string, { orders: number; sales: number }>();
  const hours = WEEK.map(() => HOURS.map(() => 0)), orders: Order[] = [];
  for (const o of data.orders) {
    const day = onDay(o), i = dayGap(from, day), k = kindOf.get(o.customer) ?? 'Other';
    if (day < (first.get(o.customer) ?? '9')) first.set(o.customer, day);
    if (i < 0 || i >= n) continue;
    const sales = orderValue(o), profit = sales - sum(o.items.map(([p, qty]) => qty * (cost.get(p) ?? 0))), of = kinds.get(k) ?? { sales: 0, profit: 0 };
    kinds.set(k, { sales: of.sales + sales, profit: of.profit + profit });
    if (kind && k !== kind) continue;
    orders.push(o);
    days[i]!.sales += sales; days[i]!.profit += profit; days[i]!.orders++;
    for (const [p, qty, price] of o.items) { const was = items.get(p) ?? { sold: 0, sales: 0 }; items.set(p, { sold: was.sold + qty, sales: was.sales + qty * price }); }
    const was = buyers.get(o.customer) ?? { orders: 0, sales: 0 };
    buyers.set(o.customer, { orders: was.orders + 1, sales: was.sales + sales });
    hours[weekday(day)]![Math.max(0, Math.min(HOURS.length - 1, +o.at.slice(11, 13) - 8))]!++;
  }
  for (const id of buyers.keys()) { const i = dayGap(from, first.get(id)!); if (i >= 0) days[i]!.fresh++; }
  // the average of each weekday, so a period with five Mondays and four Sundays is fair
  const week = WEEK.map((_, w) => { const v = days.filter((_, i) => weekday(dayPlus(from, i)) === w); return v.length ? sum(v.map((d) => d.sales)) / v.length : 0; });
  const total = (k: 'sales' | 'profit' | 'orders' | 'fresh') => sum(days.map((d) => d[k]));
  return { n, days, kinds, items, buyers, hours, week, orders, sales: total('sales'), profit: total('profit'), fresh: total('fresh'), again: buyers.size ? [...buyers.values()].filter((b) => b.orders > 1).length / buyers.size : 0 };
}
/** For each product, how many days the stock lasts at the pace of the last 30 days. */
export function lasting(data: AnalyticsData) {
  const { items } = report(data, dayPlus(data.today, -29), data.today);
  return new Map(data.products.map((p) => [p.id, items.get(p.id)?.sold ? Math.floor(p.stock / (items.get(p.id)!.sold / 30)) : Infinity]));
}
/** Customers with a habit who are overdue by it: twice their usual wait, and at least two weeks. The largest come first. */
export function quiet(data: AnalyticsData) {
  const of = new Map<string, Order[]>();
  for (const o of data.orders) { const mine = of.get(o.customer); if (mine) mine.push(o); else of.set(o.customer, [o]); }
  return data.customers.flatMap((c) => {
    const mine = (of.get(c.id) ?? []).sort((a, b) => (a.at < b.at ? -1 : 1)), waits = mine.slice(1).map((o, i) => dayGap(onDay(mine[i]!), onDay(o))).sort((a, b) => a - b);
    const usual = waits[waits.length >> 1] ?? 0, since = mine.length ? dayGap(onDay(mine.at(-1)!), data.today) : 0;
    return waits.length > 1 && since >= 14 && since > usual * 2 ? [{ ...c, usual, since, worth: sum(mine.map(orderValue)) / mine.length }] : [];
  }).sort((a, b) => b.worth - a.worth);
}

const card = 'flex h-full min-w-0 flex-col rounded-[1.25rem] border bg-card p-4 @xs/widget:p-5';
const Title = ({ children, more }: { children: React.ReactNode; more?: React.ReactNode }) => <div className="flex min-h-6 items-start justify-between gap-3"><h2 className="text-[15px] font-semibold tracking-tight">{children}</h2>{more}</div>;
const Empty = ({ children }: { children: React.ReactNode }) => <p className="m-auto max-w-56 py-6 text-center text-[13px] text-muted-foreground">{children}</p>;

function Change({ v }: { v?: number }) {
  if (v === undefined) return null;
  if (!v) return <span className="rounded-md bg-secondary px-1.5 py-0.5 text-xs font-medium text-muted-foreground">Same</span>;
  return <span className={cn('inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-xs font-semibold tabular-nums', v < 0 ? 'bg-destructive/8 text-destructive' : 'bg-success/10 text-success')}><TriangleIcon className={cn('size-2 fill-current', v < 0 && 'rotate-180')} /><span className="sr-only">{v < 0 ? 'Down' : 'Up'}</span>{Math.abs(v)}%</span>;
}

/** Joins the days into weeks or months when there are many, always as an average day so a short first week is no dip. */
const joined = (days: readonly number[], size: number) => { const n = Math.ceil(days.length / size), lead = days.length - (n - 1) * size; return Array.from({ length: n }, (_, i) => { const a = i ? lead + (i - 1) * size : 0, b = i ? a + size : lead; return { a, b: b - 1, v: sum(days.slice(a, b)) / (b - a) }; }); };
const roof = (v: number) => { const p = 10 ** Math.floor(Math.log10(Math.max(v, 1))); return [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find((k) => k * p >= v)! * p; };
const path = (vs: readonly number[], top: number) => vs.map((v, i) => `${i ? 'L' : 'M'}${vs.length > 1 ? (i / (vs.length - 1)) * 100 : 50} ${100 - Math.max(0, v / top) * 100}`).join('');

/** Two lines on one scale. Point at it, or move along it with the arrow keys. */
function Trend({ days, before, from }: { days: readonly number[]; before?: readonly number[]; from: string }) {
  const [at, setAt] = React.useState<number>();
  const id = React.useId(), size = days.length <= 31 ? 1 : days.length <= 200 ? 7 : 30, now = joined(days, size), was = before && joined(before, size), n = now.length;
  const top = roof(Math.max(...now.map((p) => p.v), ...(was ?? []).map((p) => p.v))), x = (i: number) => (n > 1 ? (i / (n - 1)) * 100 : 50), date = (i: number) => formatDay(dayPlus(from, i));
  const name = (p: { a: number; b: number }) => (p.a === p.b ? formatDay(dayPlus(from, p.a), { weekday: 'short', day: 'numeric', month: 'short' }) : `${date(p.a)} to ${date(p.b)}`), a = size > 1 ? ' a day' : '';
  const p = at === undefined ? undefined : now[at], ticks = [...new Set([0, 1, 2, 3, 4].map((i) => Math.round((i * (n - 1)) / 4)))];
  return (
    <div dir="ltr" className="grid min-h-36 min-w-0 flex-1 grid-cols-[auto_1fr] grid-rows-[1fr_auto] gap-x-3 text-[11px] tabular-nums text-muted-foreground">
      <div className="flex flex-col justify-between text-end [&>*]:-my-2">{[top, top / 2, 0].map((v) => <span key={v}>{short(v)}</span>)}</div>
      <div className="relative" onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setAt(Math.max(0, Math.min(n - 1, Math.round(((e.clientX - r.left) / r.width) * (n - 1))))); }} onPointerLeave={() => setAt(undefined)}>
        <div aria-hidden className="absolute inset-0 flex flex-col justify-between">{[0, 1, 2].map((i) => <span key={i} className="border-t border-dashed" />)}</div>
        <svg key={`${from}${n}`} aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible transition-[clip-path] duration-700 ease-out [clip-path:inset(-10%_-1%)] motion-reduce:transition-none starting:[clip-path:inset(-10%_100%_-10%_-1%)]">
          <defs><linearGradient id={id} x1="0" x2="0" y1="0" y2="1"><stop stopColor="var(--primary)" stopOpacity=".2" /><stop offset="1" stopColor="var(--primary)" stopOpacity="0" /></linearGradient></defs>
          {was && <path d={path(was.map((q) => q.v), top)} fill="none" vectorEffect="non-scaling-stroke" strokeWidth="1.5" strokeDasharray="4 4" className="stroke-muted-foreground/50" />}
          <path d={`${path(now.map((q) => q.v), top)}L100 100L0 100Z`} fill={`url(#${id})`} />
          <path d={path(now.map((q) => q.v), top)} fill="none" vectorEffect="non-scaling-stroke" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" className="stroke-primary" />
        </svg>
        <input type="range" min={0} max={n - 1} value={at ?? n - 1} onChange={(e) => setAt(+e.target.value)} onBlur={() => setAt(undefined)} aria-label="Profit over time" aria-valuetext={`${name(now[at ?? n - 1]!)}: ${money(now[at ?? n - 1]!.v)}${a}${was ? `, before ${money(was[at ?? n - 1]!.v)}` : ''}`} className="peer absolute inset-0 size-full cursor-crosshair touch-pan-y opacity-0" />
        <span aria-hidden className="pointer-events-none absolute -inset-1 rounded-lg ring-ring peer-focus-visible:ring-2" />
        {p && (
          <div aria-hidden className="pointer-events-none absolute inset-y-0" style={{ left: `${x(at!)}%` }}>
            <span className="absolute inset-y-0 border-s border-primary/50" /><span className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary ring-2 ring-card" style={{ top: `${100 - Math.max(0, p.v / top) * 100}%` }} />
            <div className={cn('absolute -top-2 z-10 grid w-max gap-0.5 rounded-xl border bg-popover px-3 py-2 text-popover-foreground shadow-lg', x(at!) > 50 ? 'end-3' : 'start-3')}><span className="text-muted-foreground">{name(p)}</span><span className="text-[13px] font-semibold">{money(p.v)}{a}</span>{was && <span className="text-muted-foreground">Before {money(was[at!]!.v)}</span>}</div>
          </div>
        )}
      </div>
      <div className="relative col-start-2 mt-2 h-4">{ticks.map((i) => <span key={i} className={cn('absolute whitespace-nowrap', i === 0 ? '' : i === n - 1 ? '-translate-x-full' : '-translate-x-1/2', i !== 0 && i !== n - 1 && i !== ticks[2] && 'hidden @md/widget:inline')} style={{ left: `${x(i)}%` }}>{date(now[i]!.a)}</span>)}</div>
    </div>
  );
}

function Bars({ week }: { week: readonly number[] }) {
  const top = Math.max(...week), best = week.indexOf(top), [over, setOver] = React.useState<number>(), on = over ?? best;
  if (!top) return <Empty>No orders in these days.</Empty>;
  return (
    <div role="img" aria-label={week.map((v, i) => `${WEEK[i]} ${money(v)}`).join(', ')} className="mt-6 flex min-h-20 flex-1 gap-2 @xs/widget:gap-3" onPointerLeave={() => setOver(undefined)}>
      {week.map((v, i) => (
        <div key={i} onPointerEnter={() => setOver(i)} className="flex min-w-0 flex-1 flex-col text-center text-xs">
          <div className="relative flex-1"><div className="absolute inset-x-0 bottom-0 flex flex-col justify-end transition-[height] duration-500 ease-out starting:h-0" style={{ height: `${Math.max(4, (v / top) * 100)}%` }}>
            {i === on && <span className="absolute bottom-full start-1/2 mb-1 -translate-x-1/2 whitespace-nowrap font-medium tabular-nums rtl:translate-x-1/2">{short(v)}</span>}
            <span className={cn('h-full rounded-lg transition-colors', i === on ? 'bg-linear-to-b from-primary to-primary/65' : 'bg-foreground/8')} />
          </div></div>
          <span className={cn('mt-2', i === on ? 'font-semibold text-accent-foreground' : 'text-muted-foreground')}>{WEEK[i]}</span>
        </div>
      ))}
    </div>
  );
}

/** Half a dial of small marks. The long mark is the goal. */
function Dial({ value, goal, children }: { value: number; goal: number; children: React.ReactNode }) {
  const n = 45, mark = Math.round(goal * (n - 1));
  return (
    <div className="relative mx-auto mt-auto w-full max-w-72">
      <svg aria-hidden viewBox="0 0 200 104" className={cn('w-full overflow-visible', value >= goal ? 'text-success' : 'text-primary')}>
        {Array.from({ length: n }, (_, i) => <rect key={i} x={i === mark ? -2 : 4} y="98.6" width={i === mark ? 26 : 20} height="2.8" rx="1" transform={`rotate(${(i / (n - 1)) * 180} 100 100)`} className={cn('animate-in', i === mark ? 'fill-foreground' : i / (n - 1) <= value ? 'fill-current' : 'fill-foreground/12')} style={{ opacity: i === mark ? 1 : Math.min(1, 0.3 + i / 14), animationDelay: `${i * 10}ms`, animationFillMode: 'backwards' }} />)}
      </svg>
      <div className="absolute inset-x-0 bottom-0 text-center">{children}</div>
    </div>
  );
}

function Rows({ rows, open }: { rows: readonly Row[]; open: (to: Open) => void }) {
  return (
    <ul className="-mx-2 mt-2 min-h-0 flex-1 overflow-y-auto">
      {rows.map((r) => {
        const inside = <>{r.picture}<span className="min-w-0 flex-1"><span className="block truncate text-[13px] font-medium">{r.name}</span><span className="block truncate text-xs text-muted-foreground">{r.more}</span></span><span className={cn('shrink-0 text-[13px] font-medium tabular-nums', r.bad && 'text-destructive')}>{r.value}</span></>;
        const look = 'flex w-full items-center gap-3 rounded-xl px-2 py-2 text-start outline-none';
        return <li key={r.key}>{r.to ? <button type="button" onClick={() => open(r.to!)} className={cn(look, 'transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring')}>{inside}</button> : <div className={look}>{inside}</div>}</li>;
      })}
    </ul>
  );
}
const Picture = ({ of: p }: { of: Product }) => <span aria-hidden className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-[0.7rem] border bg-muted text-sm font-semibold text-muted-foreground [&_img]:size-full [&_img]:object-cover [&_svg]:size-6">{p.picture ?? p.name[0]}</span>;

/** Questions the figures can answer on the spot. `onAsk` sends anything typed to your own assistant instead. */
function Ask({ questions, answer }: { questions: readonly string[]; answer: (q: string) => Promise<string> | string }) {
  const [said, setSaid] = React.useState<{ q: string; a?: string }>(), [text, setText] = React.useState('');
  const ask = async (q: string) => {
    if (!q.trim()) return;
    setText(''); setSaid({ q });
    const a = await Promise.resolve(answer(q)).catch(() => 'That did not work. Please ask again.');
    setSaid((s) => (s?.q === q ? { q, a } : s));
  };
  return (
    <>
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto" aria-live="polite">
        <span aria-hidden className={cn('mx-auto mt-3 shrink-0 rounded-full transition-[width,height] duration-300 shadow-[0_14px_24px_-10px_var(--primary)] [background:radial-gradient(circle_at_32%_26%,color-mix(in_oklab,var(--primary)_25%,white),var(--primary)_46%,color-mix(in_oklab,var(--primary)_55%,black))]', said ? 'size-9' : 'size-14', said && !said.a && 'animate-pulse')} />
        {said ? <div className="mt-4 text-center"><p className="text-xs text-muted-foreground">{said.q}</p>{said.a && <p className="mt-1 animate-rise text-balance text-sm leading-relaxed">{said.a}</p>}</div> : <p className="mt-4 text-center text-sm font-medium">What would you like to know?</p>}
        <div className="mt-auto flex flex-wrap justify-center gap-1.5 pt-4">{questions.filter((q) => q !== said?.q).slice(0, said ? 2 : 4).map((q) => <button key={q} type="button" onClick={() => ask(q)} className="rounded-full border px-2.5 py-1 text-xs outline-none transition-colors hover:border-primary/50 hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring">{q}</button>)}</div>
      </div>
      <form onSubmit={(e) => { e.preventDefault(); void ask(text); }} className="mt-3 flex items-center gap-1 rounded-full border bg-muted/60 p-1 ps-4 focus-within:ring-2 focus-within:ring-ring">
        <input aria-label="Your question" value={text} onChange={(e) => setText(e.target.value)} placeholder="Type a question" className="min-w-0 flex-1 bg-transparent text-[13px] outline-none placeholder:text-muted-foreground" />
        <Button size="icon-sm" shape="pill" type="submit" aria-label="Ask" disabled={!text.trim()}><SendIcon /></Button>
      </form>
    </>
  );
}

/** What is left to sell this month, and what that means for each day. */
function Goal({ data }: { data: AnalyticsData }) {
  const { collapsed } = useSidebar(), from = `${data.today.slice(0, 8)}01`, next = new Date(Date.UTC(+data.today.slice(0, 4), +data.today.slice(5, 7), 1)).toISOString().slice(0, 10);
  const { sales } = React.useMemo(() => report(data, from, data.today), [data, from]), left = Math.max(0, data.goals.month - sales), days = dayGap(data.today, next), part = Math.min(1, sales / (data.goals.month || 1));
  if (collapsed || !data.goals.month) return null;
  return (
    <SidebarFooter className="border-0 p-3">
      <div className="relative overflow-hidden rounded-[1.25rem] bg-[#0b1b45] p-4 text-white [background-image:radial-gradient(120%_90%_at_0%_0%,#2563eb,transparent_75%)]">
        <p className="text-[13px] font-medium text-white/90">{formatDay(data.today, { month: 'long' })} goal</p>
        <p className="mt-3 text-xl font-semibold tabular-nums tracking-tight">{short(sales)} <span className="text-[13px] font-normal text-white/85">of {short(data.goals.month)}</span></p>
        <div aria-hidden className="mt-2.5 h-1.5 rounded-full bg-white/20"><div className="h-full rounded-full bg-white" style={{ width: `${part * 100}%` }} /></div>
        <p className="mt-2.5 text-xs text-white/85">{left ? `${short(left / days)} a day for ${days === 1 ? 'the last day' : `${days} days`} gets you there.` : 'Reached. Everything from here is extra.'}</p>
      </div>
    </SidebarFooter>
  );
}

const START: WidgetPlace[] = [['sales', 3, 2], ['orders', 3, 2], ['average', 3, 2], ['fresh', 3, 2], ['profit', 8, 7], ['days', 4, 3], ['again', 4, 4], ['best', 8, 6], ['ask', 4, 6]].map(([id, w, h]) => ({ id, w, h }) as WidgetPlace);
const isPlace = (p: unknown): p is WidgetPlace => { const q = p as WidgetPlace | null; return typeof q?.id === 'string' && q.w > 0 && q.h > 0; };

/**
 * The sales of a business on a board people arrange themselves. Pass your own `data`; every figure comes from the orders in it.
 * The board is remembered in the browser. To keep it with the user instead, pass it as `board` and save what `onBoard` gives you.
 */
export default function AnalyticsDashboard({ data: given, board: saved, onBoard, widgets: own = [], onNavigate, onAsk, onAct, className = 'h-[max(40rem,min(62rem,100dvh-2.5rem))] rounded-3xl border' }: {
  data?: AnalyticsData;
  board?: readonly WidgetPlace[];
  onBoard?: (board: WidgetPlace[]) => void;
  /** Widgets of your own. They wait in the tray with the others. */
  widgets?: readonly BoardWidget[];
  /** Called with 'orders', 'products', 'customers' or 'due' by the menu. Without it, the menu opens a list beside the board. */
  onNavigate?: (page: string) => void;
  /** Answers what people type. Without it, simple questions are answered from the data. */
  onAsk?: (question: string) => Promise<string>;
  onAct?: (act: AnalyticsAct) => void;
  className?: string;
}) {
  const [demo] = React.useState(() => given ?? demoData(toDay(new Date()))), data = given ?? demo;
  const [range, setRange] = React.useState({ from: dayPlus(data.today, -29), to: data.today });
  const [kind, setKind] = React.useState<string>(), [editing, setEditing] = React.useState(false), [done, setDone] = React.useState<readonly string[]>([]);
  const [open, setOpen] = React.useState<Open>(), [board, setBoard] = React.useState<readonly WidgetPlace[]>(saved ?? START), key = `board:${data.name}`;
  React.useEffect(() => {
    if (saved || onBoard) return;
    try { const v: unknown = JSON.parse(localStorage.getItem(key) ?? 'null'); if (Array.isArray(v)) setBoard(v.filter(isPlace)); } catch { /* private window */ }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const keep = (next: WidgetPlace[]) => {
    setBoard(next);
    if (onBoard) return onBoard(next);
    try { localStorage.setItem(key, JSON.stringify(next)); } catch { /* private window */ }
  };

  const { from, to } = range, n = dayGap(from, to) + 1;
  const now = React.useMemo(() => report(data, from, to, kind), [data, from, to, kind]);
  // no comparison when the orders do not go back that far
  const was = React.useMemo(() => (data.orders.some((o) => onDay(o) <= dayPlus(from, -n)) ? report(data, dayPlus(from, -n), dayPlus(from, -1), kind) : undefined), [data, from, n, kind]);
  const stock = React.useMemo(() => lasting(data), [data]), silent = React.useMemo(() => quiet(data).filter((c) => !kind || c.kind === kind), [data, kind]);
  const customer = React.useMemo(() => new Map(data.customers.map((c) => [c.id, c])), [data]), product = React.useMemo(() => new Map(data.products.map((p) => [p.id, p])), [data]);
  const kinds = [...new Set([...data.customers.map((c) => c.kind), ...now.kinds.keys()])].sort(), tone = (k: string) => ['var(--k1)', 'var(--k2)', 'var(--k3)'][kinds.indexOf(k)] ?? 'var(--muted-foreground)';
  const span = n === 1 ? 'the day before' : `the ${n} days before`, inKind = (id: string) => !kind || customer.get(id)?.kind === kind, called = (id: string) => customer.get(id)?.name ?? 'Unknown customer';
  const late = (o: Order) => (o.due ? dayGap(o.due, data.today) : 0);
  const allOwed = data.orders.filter((o) => late(o) > 0).sort((a, b) => late(b) - late(a)), owed = allOwed.filter((o) => inKind(o.customer)), payers = (os: readonly Order[]) => plural(new Set(os.map((o) => o.customer)).size, 'customer');
  const latest = React.useMemo(() => [...data.orders].sort((a, b) => (a.at < b.at ? 1 : -1)), [data]), soon = data.products.filter((p) => stock.get(p.id)! < 14).sort((a, b) => stock.get(a.id)! - stock.get(b.id)!);
  const lasts = (id: string) => { const d = stock.get(id)!; return d === Infinity ? 'Not selling' : d < 1 ? 'Runs out today' : d > 90 ? 'Over 90 days' : `Lasts ${plural(d, 'day')}`; };

  // rows and pages for the list beside the board
  const orderRow = (o: Order, by = false): Row => ({ key: o.id, name: by ? called(o.customer) : o.id, more: `${by ? `${o.id}, ` : ''}${formatDay(onDay(o))}${late(o) > 0 ? `, ${plural(late(o), 'day')} late` : o.due ? `, due ${formatDay(o.due)}` : ', paid'}`, value: money(orderValue(o)), bad: late(o) > 0, to: { kind: 'order', id: o.id } });
  const customerRow = (id: string, orders: number, sales: number): Row => ({ key: id, name: called(id), more: `${customer.get(id)?.kind ?? 'Other'}, ${plural(orders, 'order')}`, value: short(sales), to: { kind: 'customer', id } });
  const productRow = (p: Product): Row => ({ key: p.id, name: p.name, more: `${plural(p.stock, 'piece')} in stock`, value: lasts(p.id), bad: stock.get(p.id)! < 14, to: { kind: 'product', id: p.id }, picture: <Picture of={p} /> });
  const bySales = [...now.buyers].sort((a, b) => b[1].sales - a[1].sales), once = bySales.filter(([, b]) => b.orders === 1);
  const page = (o: Open): Page => {
    if (o.kind === 'customer') {
      const mine = latest.filter((x) => x.customer === o.id), due = mine.filter((x) => late(x) > 0), c = customer.get(o.id), total = sum(mine.map(orderValue));
      return { title: called(o.id), more: c?.kind ?? '', call: c?.phone, facts: [['Bought in total', money(total)], ['Usual order', money(total / (mine.length || 1))], ['Last order', mine[0] ? formatDay(onDay(mine[0])) : 'None yet'], ...(due.length ? [['Overdue', money(sum(due.map(orderValue)))] as [string, string]] : [])], heading: 'Orders', rows: mine.slice(0, 40).map((x) => orderRow(x)), act: due.length ? { label: 'Send a reminder', done: `Reminder sent to ${called(o.id)}`, does: { kind: 'remind', customer: o.id, orders: due.map((x) => x.id) } } : undefined };
    }
    if (o.kind === 'product') {
      const p = product.get(o.id), i = now.items.get(o.id), by = new Map<string, number>(), a = report(data, dayPlus(data.today, -29), data.today).items.get(o.id)?.sold ?? 0, qty = Math.max(0, Math.ceil((a * 1.5 - (p?.stock ?? 0)) / 10) * 10);
      for (const x of now.orders) for (const [id, q] of x.items) if (id === o.id) by.set(x.customer, (by.get(x.customer) ?? 0) + q);
      return { title: p?.name ?? o.id, more: `${formatDay(from)} to ${formatDay(to)}`, facts: [['Sold', plural(i?.sold ?? 0, 'piece')], ['Sales', money(i?.sales ?? 0)], ['In stock', plural(p?.stock ?? 0, 'piece')], ['At this pace', lasts(o.id)]], heading: 'Who buys it', rows: [...by].sort((a, b) => b[1] - a[1]).slice(0, 20).map(([id, q]) => ({ key: id, name: called(id), more: customer.get(id)?.kind ?? '', value: plural(q, 'piece'), to: { kind: 'customer', id } })), act: qty ? { label: `Order ${qty.toLocaleString('en-IN')} more`, done: `${qty.toLocaleString('en-IN')} more ordered`, does: { kind: 'reorder', product: o.id, qty } } : undefined };
    }
    if (o.kind === 'order') {
      const x = data.orders.find((y) => y.id === o.id);
      if (!x) return { title: o.id, more: 'This order is not here any more', rows: [] };
      return { title: x.id, more: called(x.customer), facts: [['Ordered', `${formatDay(onDay(x))}, ${x.at.slice(11, 16)}`], ['Total', money(orderValue(x))], ['Payment', late(x) > 0 ? `${plural(late(x), 'day')} late` : x.due ? `Due ${formatDay(x.due)}` : 'Paid']], heading: 'In this order', rows: x.items.map(([id, q, price]) => ({ key: id, name: product.get(id)?.name ?? id, more: `${q} at ${money(price)}`, value: money(q * price), to: { kind: 'product', id }, picture: product.get(id) && <Picture of={product.get(id)!} /> })) };
    }
    if (o.kind === 'due') return { title: 'To collect', more: allOwed.length ? `${money(sum(allOwed.map(orderValue)))} is late, from ${payers(allOwed)}` : 'Nobody is late', rows: allOwed.map((x) => orderRow(x, true)) };
    if (o.kind === 'once') return { title: 'Ordered once', more: `${plural(once.length, 'customer')} between ${formatDay(from)} and ${formatDay(to)}`, rows: once.map(([id, b]) => customerRow(id, b.orders, b.sales)) };
    if (o.kind === 'products') return { title: 'Products', more: 'What runs out first comes first', rows: [...data.products].sort((a, b) => stock.get(a.id)! - stock.get(b.id)!).map(productRow) };
    if (o.kind === 'customers') return { title: 'Customers', more: `By sales, ${formatDay(from)} to ${formatDay(to)}${kind ? `, only ${kind.toLowerCase()}` : ''}`, rows: bySales.map(([id, b]) => customerRow(id, b.orders, b.sales)) };
    return { title: 'Orders', more: `The latest ${Math.min(60, latest.length)} of ${latest.length.toLocaleString('en-IN')}`, rows: latest.slice(0, 60).map((x) => orderRow(x, true)) };
  };
  const shownPage = React.useRef<Page>(undefined);
  if (open) shownPage.current = page(open); // kept while the drawer slides out
  const sheet = shownPage.current;

  // sentences
  const up = change(now.sales, was?.sales), moved = was ? kinds.map((k) => ({ k, by: (now.kinds.get(k)?.sales ?? 0) - (was.kinds.get(k)?.sales ?? 0) })).sort((a, b) => (now.sales >= was.sales ? b.by - a.by : a.by - b.by)) : [];
  const headline = up === undefined ? `${money(now.sales)} in sales` : up === 0 ? `Sales are the same as ${span}` : `Sales are ${Math.abs(up)}% ${up > 0 ? 'up on' : 'down on'} ${span}${kind || !moved[0] || kinds.length < 2 ? '' : `, mostly from ${moved[0].k.toLowerCase()}`}`;
  const missing = Math.ceil(data.goals.again * now.buyers.size) - (now.buyers.size - once.length), best = now.week.indexOf(Math.max(...now.week)), usual = sum(now.week) / 7;
  const QUESTIONS = ['What changed?', 'What runs out first?', 'Who went quiet?', 'Who owes us money?'];
  const answer = (q: string): string | Promise<string> => {
    const t = q.toLowerCase(), i = QUESTIONS.indexOf(q), has = (r: RegExp) => i < 0 && r.test(t);
    if (i < 0 && onAsk) return onAsk(q);
    const p = i < 0 && data.products.find((x) => t.includes(x.name.toLowerCase()) || t.split(/\W+/).some((w) => w.length > 3 && x.name.toLowerCase().includes(w))), c = i < 0 && data.customers.find((x) => t.includes(x.name.toLowerCase()));
    if (c) { const b = now.buyers.get(c.id); return b ? `${c.name} ordered ${b.orders === 1 ? 'once' : `${b.orders} times`} for ${money(b.sales)} in this period.` : `${c.name} has not ordered in this period.`; }
    if (p) return `${plural(now.items.get(p.id)?.sold ?? 0, 'piece')} of ${p.name} sold for ${money(now.items.get(p.id)?.sales ?? 0)}. ${stock.get(p.id) === Infinity ? 'It is not selling now' : `The stock ${lasts(p.id).toLowerCase()}`}.`;
    if (i === 1 || has(/stock|run|left|reorder/)) return soon[0] ? `${soon[0].name}. The ${plural(soon[0].stock, 'piece')} left ${stock.get(soon[0].id)! < 1 ? 'run out today' : `last about ${plural(stock.get(soon[0].id)!, 'day')}`}.${soon[1] ? ` After that, ${soon[1].name.toLowerCase()}.` : ''}` : 'Nothing. Every product lasts at least two weeks.';
    if (i === 2 || has(/quiet|stop|lost|gone/)) return silent[0] ? `${silent[0].name} usually orders every ${plural(silent[0].usual, 'day')} and has not for ${silent[0].since}.${silent.length > 1 ? ` ${plural(silent.length - 1, 'other is', 'others are')} late too.` : ''}` : 'Nobody. All regular customers are on time.';
    if (i === 3 || has(/owe|paid|pay|late|due|collect/)) return owed[0] ? `${money(sum(owed.map(orderValue)))} is late, from ${payers(owed)}. The longest wait is for ${called(owed[0].customer)}, ${plural(late(owed[0]), 'day')}.` : 'Nobody. Every bill is paid or not due yet.';
    if (i === 0 || has(/sale|change|profit|why|how|month|week/)) return `${headline}. Profit is ${money(now.profit)}, ${change(now.profit, was?.profit) === undefined ? 'with nothing to compare it to yet' : `${money(was!.profit)} ${span}`}.`;
    return 'I can answer questions about sales, stock, payments, and any customer or product by name.';
  };

  const kpi = (name: string, Icon: typeof BoxIcon, value: number, before: number | undefined, show: (n: number) => string, line: readonly number[]) => {
    const pts = joined(line, line.length <= 31 ? 1 : 7).map((p) => p.v);
    return (
      <section className={cn(card, 'gap-1.5 pt-[1.15rem]')} aria-label={name}>
        <Title more={<Icon className="hidden size-[1.125rem] shrink-0 text-primary @[12rem]/widget:block" />}>{name}</Title>
        <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1"><span className="text-xl font-semibold leading-8 tracking-tight tabular-nums @[14rem]/widget:text-[1.7rem]">{show(value)}</span><Change v={change(value, before)} /></p>
        <p className="truncate text-xs text-muted-foreground">{before === undefined ? 'Nothing to compare with yet' : <>{show(before)} <span className="@[12rem]/widget:hidden">before</span><span className="hidden @[12rem]/widget:inline">{span}</span></>}</p>
        {/* no room in a small card; pull the card taller and it appears */}
        <div aria-hidden className="relative min-h-0 flex-1 overflow-hidden"><svg viewBox="0 -3 100 106" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[clamp(0px,(100%-2.5rem)*99,100%)] w-full"><path d={path(pts, Math.max(...pts, 1))} fill="none" vectorEffect="non-scaling-stroke" strokeWidth="2" strokeLinejoin="round" className="stroke-primary" /></svg></div>
      </section>
    );
  };
  const list = (title: string, rows: readonly Row[], none: string, more?: React.ReactNode) => <section className={card} aria-label={title}><Title more={more}>{title}</Title>{rows.length ? <Rows rows={rows} open={setOpen} /> : <Empty>{none}</Empty>}</section>;
  const total = sum([...now.kinds.values()].map((k) => Math.max(0, k.profit))) || 1, busiest = Math.max(...now.hours.flat(), 1);

  const widgets: BoardWidget[] = [
    { id: 'sales', title: 'Sales', about: 'With the period before', w: 3, h: 2, body: kpi('Sales', WalletIcon, now.sales, was?.sales, short, now.days.map((d) => d.sales)) },
    { id: 'orders', title: 'Orders', about: 'With the period before', w: 3, h: 2, body: kpi('Orders', ShoppingCartIcon, now.orders.length, was?.orders.length, (v) => v.toLocaleString('en-IN'), now.days.map((d) => d.orders)) },
    { id: 'average', title: 'Average order', about: 'Sales for each order', w: 3, h: 2, body: kpi('Average order', ReceiptIcon, now.sales / (now.orders.length || 1), was && was.sales / (was.orders.length || 1), money, now.days.map((d) => d.sales / (d.orders || 1))) },
    { id: 'fresh', title: 'New customers', about: 'First order in this period', w: 3, h: 2, body: kpi('New customers', UserPlusIcon, now.fresh, was?.fresh, String, now.days.map((d) => d.fresh)) },
    { id: 'profit', title: 'Profit', about: 'Over time, and who it comes from', w: 8, h: 7, minW: 5, minH: 5, body: (
      <section className={card} aria-label="Profit">
        <div className="flex min-h-0 flex-1 flex-col gap-x-8 gap-y-5 @xl/widget:flex-row">
          <div className="flex shrink-0 flex-col @xl/widget:w-40"><Title>Profit</Title><p className="mt-1 text-[2.1rem] font-semibold leading-none tracking-tight tabular-nums @xl/widget:mt-auto @xl/widget:text-[2.6rem]">{short(now.profit)}</p><p className="mt-2.5 flex flex-wrap items-center gap-2 text-xs text-muted-foreground"><Change v={change(now.profit, was?.profit)} />{was ? <span className="inline-flex items-center gap-1.5"><span aria-hidden className="w-4 border-t-2 border-dashed border-muted-foreground/50" />{span}</span> : 'Nothing to compare with yet'}</p><p className="mt-1.5 text-xs text-muted-foreground @xl/widget:mb-6">{now.sales ? `${Math.round((now.profit / now.sales) * 100)}% of sales` : 'No sales'}</p></div>
          <Trend days={now.days.map((d) => d.profit)} before={was?.days.map((d) => d.profit)} from={from} />
        </div>
        {kinds.length > 1 && <div className="mt-5 rounded-2xl border p-4">
          <p className="flex items-center justify-between text-[13px] font-semibold">Who it comes from<span className="hidden font-normal text-muted-foreground @md/widget:inline">{kind ? 'Press again to see everyone' : 'Press one to see only theirs'}</span></p>
          <div className="mt-3 flex gap-1">
            {kinds.map((k) => { const v = now.kinds.get(k)?.profit ?? 0; return (
              <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(kind === k ? undefined : k)} style={{ '--k': tone(k), flexGrow: Math.max(0.12, v / total) } as React.CSSProperties} className={cn('group/kind min-w-0 basis-0 text-start outline-none transition-opacity focus-visible:ring-2 focus-visible:ring-ring', kind && kind !== k && 'text-muted-foreground')}>
                <span className="flex h-14 flex-col justify-center border-s-2 border-(--k) bg-linear-to-t from-(--k)/8 to-transparent ps-2 transition-colors @md/widget:ps-3 group-hover/kind:from-(--k)/18"><span className="truncate text-sm font-semibold tabular-nums @xl/widget:text-lg @xl/widget:leading-6">{short(v)}</span><span className="truncate text-xs text-muted-foreground">{k}</span></span><span className={cn('block h-2 bg-(--k) transition-opacity', kind && kind !== k && 'opacity-30')} />
              </button>
            ); })}
          </div>
        </div>}
      </section>
    ) },
    { id: 'days', title: 'Busiest day', about: 'Average sales by weekday', w: 4, h: 3, minW: 3, minH: 3, body: <section className={card} aria-label="Busiest day"><Title more={!!usual && <span className="hidden pt-0.5 text-xs text-muted-foreground @xs/widget:inline">{FULL[best]}, {Math.round((now.week[best]! / usual - 1) * 100)}% over average</span>}>Busiest day</Title><Bars week={now.week} /></section> },
    { id: 'again', title: 'Customers who came back', about: 'And how many are missing to the goal', w: 4, h: 4, minW: 3, minH: 4, body: (
      <section className={card} aria-label="Customers who came back"><Title more={!!once.length && <Button size="xs" variant="outline" shape="pill" onClick={() => setOpen({ kind: 'once' })}>Who did not</Button>}>Came back</Title>
        {now.buyers.size ? <Dial value={now.again} goal={data.goals.again}><p className="text-[2rem] font-semibold leading-none tracking-tight tabular-nums">{Math.round(now.again * 100)}%</p><p className="mt-1.5 text-xs text-muted-foreground">ordered twice or more</p></Dial> : <Empty>No customers in these days.</Empty>}
        {!!now.buyers.size && <p className="mt-3 text-center text-[13px]">{missing > 0 ? <>{plural(missing, 'more customer')} to reach {Math.round(data.goals.again * 100)}%</> : <span className="font-medium text-success">Over the goal of {Math.round(data.goals.again * 100)}%</span>}</p>}
      </section>
    ) },
    { id: 'best', title: 'Best sellers', about: 'What sells, and how long it lasts', w: 8, h: 6, minW: 4, minH: 3, body: (
      <section className={card} aria-label="Best sellers"><Title more={<Button size="xs" variant="outline" shape="pill" onClick={() => setOpen({ kind: 'products' })}>All products</Button>}>Best sellers</Title>
        {now.items.size ? <div tabIndex={0} role="region" aria-label="Best sellers table" className="-mx-2 mt-2 min-h-0 flex-1 overflow-auto rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring"><table className="w-full text-[13px]"><thead className="sticky top-0 z-10 bg-card text-xs text-muted-foreground"><tr className="[&>th]:px-2 [&>th]:py-1.5 [&>th]:font-medium"><th className="text-start">Product</th><th className="hidden text-end @md/widget:table-cell">Sold</th><th className="text-end">Sales</th><th className="hidden text-end @md/widget:table-cell">Change</th><th className="hidden text-end @lg/widget:table-cell">Stock</th></tr></thead>
          <tbody>{[...now.items].sort((a, b) => b[1].sales - a[1].sales).map(([id, i]) => { const p = product.get(id); return (
            <tr key={id} className="relative border-t transition-colors hover:bg-muted [&>td]:p-2"><td className="w-full max-w-0"><button type="button" onClick={() => setOpen({ kind: 'product', id })} className="flex w-full items-center gap-3 text-start font-medium outline-none after:absolute after:inset-0 after:rounded-lg focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-ring">{p && <Picture of={p} />}<span className="truncate">{p?.name ?? id}</span></button></td><td className="hidden text-end tabular-nums text-muted-foreground @md/widget:table-cell">{i.sold.toLocaleString('en-IN')}</td><td className="text-end font-medium tabular-nums">{short(i.sales)}</td><td className="hidden text-end @md/widget:table-cell"><Change v={change(i.sales, was?.items.get(id)?.sales)} /></td><td className={cn('hidden whitespace-nowrap text-end tabular-nums @lg/widget:table-cell', stock.get(id)! < 14 ? 'font-medium text-destructive' : 'text-muted-foreground')}>{stock.has(id) ? lasts(id) : ''}</td></tr>
          ); })}</tbody></table></div> : <Empty>Nothing sold in these days.</Empty>}
      </section>
    ) },
    { id: 'ask', title: 'Ask', about: 'Questions about your numbers', w: 4, h: 6, minW: 3, minH: 5, body: <section className={card} aria-label="Ask"><Title>Ask</Title><Ask questions={QUESTIONS} answer={answer} /></section> },
    { id: 'due', title: 'To collect', about: 'Bills that are late', w: 4, h: 4, minW: 3, minH: 3, body: list('To collect', owed.slice(0, 12).map((o) => orderRow(o, true)), 'Every bill is paid or not due yet.', !!owed.length && <span className="font-semibold tabular-nums text-destructive">{short(sum(owed.map(orderValue)))}</span>) },
    { id: 'quiet', title: 'Gone quiet', about: 'Regulars who are late with an order', w: 4, h: 4, minW: 3, minH: 3, body: list('Gone quiet', silent.map((c) => ({ key: c.id, name: c.name, more: `Usually every ${plural(c.usual, 'day')}`, value: `${c.since} days`, to: { kind: 'customer', id: c.id } })), 'All regular customers are on time.') },
    { id: 'top', title: 'Best customers', about: 'Who buys the most', w: 4, h: 4, minW: 3, minH: 3, body: list('Best customers', bySales.slice(0, 12).map(([id, b]) => customerRow(id, b.orders, b.sales)), 'No customers in these days.') },
    { id: 'latest', title: 'Latest orders', about: 'As they come in', w: 4, h: 5, minW: 3, minH: 3, body: list('Latest orders', latest.filter((o) => inKind(o.customer)).slice(0, 12).map((o) => orderRow(o, true)), 'No orders yet.') },
    { id: 'hours', title: 'When orders come in', about: 'By weekday and hour', w: 8, h: 4, minW: 5, minH: 4, body: (
      <section className={card} aria-label="When orders come in"><Title>When orders come in</Title>
        <div role="img" aria-label={now.orders.length ? `Orders by weekday and hour. The busiest hour has ${plural(busiest, 'order')}.` : 'No orders'} className="mt-3 grid min-h-0 flex-1 grid-cols-[2.25rem_repeat(12,minmax(0,1fr))] gap-1 text-[11px] text-muted-foreground">
          {now.hours.map((row, d) => <React.Fragment key={d}><span className="self-center">{WEEK[d]}</span>{row.map((v, h) => <span key={h} title={`${WEEK[d]}, ${HOURS[h]}:00: ${plural(v, 'order')}`} className="min-h-3 rounded-[5px] bg-foreground/5" style={v ? { background: `color-mix(in oklab, var(--primary) ${18 + (v / busiest) * 82}%, var(--card))` } : undefined} />)}</React.Fragment>)}
          <span />{HOURS.map((h) => <span key={h} className="text-center tabular-nums">{h % 2 ? '' : h}</span>)}
        </div>
      </section>
    ) },
    ...own,
  ];

  const found = React.useMemo(() => [...data.customers.map((c) => ({ id: `customer:${c.id}`, label: c.name, hint: c.kind })), ...data.products.map((p) => ({ id: `product:${p.id}`, label: p.name, hint: 'Product' })), ...data.orders.map((o) => ({ id: `order:${o.id}`, label: o.id, hint: customer.get(o.customer)?.name }))], [data, customer]);
  const did = sheet?.act && JSON.stringify(sheet.act.does);
  const go = (kind: 'orders' | 'products' | 'customers' | 'due') => () => (onNavigate ? onNavigate(kind) : setOpen({ kind }));
  const exportOrders = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([[['Number', 'Day', 'Customer', 'Kind', 'Products', 'Total', 'To pay by'], ...now.orders.map((o) => [o.id, onDay(o), called(o.customer), customer.get(o.customer)?.kind ?? '', o.items.map(([p, q]) => `${q} ${product.get(p)?.name ?? p}`).join('; '), orderValue(o), o.due ?? 'Paid'])].map((r) => r.map(csvCell).join(',')).join('\r\n')], { type: 'text/csv' }));
    a.download = `orders-${from}-to-${to}.csv`; a.click(); URL.revokeObjectURL(a.href);
    toast.success(`${plural(now.orders.length, 'order')} saved as a file`);
  };
  const ago = (label: string, days: number) => ({ label, range: () => ({ from: toDate(dayPlus(data.today, 1 - days)), to: toDate(data.today) }) }), month = `${data.today.slice(0, 8)}01`, lastEnd = dayPlus(month, -1);
  const presets = [ago('Last 7 days', 7), ago('Last 30 days', 30), ago('Last 90 days', 90), { label: 'This month', range: () => ({ from: toDate(month), to: toDate(data.today) }) }, { label: 'Last month', range: () => ({ from: toDate(`${lastEnd.slice(0, 8)}01`), to: toDate(lastEnd) }) }];

  return (
    <div className={cn('overflow-hidden bg-background text-start text-foreground [--k1:var(--primary)] [--k2:#0ea5a0] [--k3:#e8730c] dark:[--k2:#0d9488] dark:[--k3:#ea580c]', className)}>
      <AppShell className="h-full" sidebar={
        <Sidebar>
          <SidebarHeader><svg aria-hidden viewBox="0 0 24 24" className="size-7 shrink-0 fill-primary"><path d="M12 1.5 21 6.7v5.1l-9-5.2-9 5.2V6.7z" /><path d="M3 14.3l9-5.2 9 5.2v3L12 22.5l-9-5.200z" opacity=".55" /></svg><span className="truncate text-[17px] font-semibold tracking-tight">{data.name}</span></SidebarHeader>
          <SidebarContent className="pt-4"><SidebarGroup>
            <SidebarItem icon={<LayoutDashboardIcon />} label="Dashboard" active />
            <SidebarItem icon={<ShoppingCartIcon />} label="Orders" badge={latest.filter((o) => onDay(o) === data.today).length || undefined} onClick={go('orders')} />
            <SidebarItem icon={<PackageIcon />} label="Products" badge={soon.length || undefined} onClick={go('products')} />
            <SidebarItem icon={<UsersIcon />} label="Customers" onClick={go('customers')} />
            <SidebarItem icon={<WalletIcon />} label="To collect" badge={allOwed.length || undefined} onClick={go('due')} />
          </SidebarGroup></SidebarContent>
          <Goal data={data} />
        </Sidebar>
      }>
        <Topbar>
          <SearchBar className="min-w-0 max-w-sm flex-1 [&_input]:h-9 [&_input]:rounded-full [&_input]:bg-muted/60" placeholder="Search anything" items={found} onSelect={({ id }) => { const [k, ...rest] = id.split(':'); setOpen({ kind: k as 'customer', id: rest.join(':') }); }} />
          <ThemeToggle className="ms-auto" /><Avatar name={data.user} size="sm" />
        </Topbar>
        <AppContent className="@container bg-muted pb-0 sm:pb-0">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <div><h1 className="flex flex-wrap items-center gap-2 text-2xl font-semibold tracking-tight">Dashboard{kind && <button type="button" onClick={() => setKind(undefined)} aria-label={`Only ${kind}. Show everyone`} className="inline-flex animate-in items-center gap-1.5 rounded-full border bg-card py-1 pe-2 ps-2.5 text-xs font-medium tracking-normal outline-none hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring"><span className="size-2 rounded-full" style={{ background: tone(kind) }} />Only {kind.toLowerCase()}<XIcon className="size-3" /></button>}</h1><p className="mt-0.5 text-[13px] text-muted-foreground">{headline}.</p></div>
            <div className="flex flex-wrap items-center gap-2">
              {editing ? <Button size="sm" shape="pill" variant="outline" className="bg-card" onClick={() => keep(START)}>Start over</Button> : <>
                <DateRangePicker className="h-(--control-h-sm) w-auto rounded-full bg-card text-[13px]" value={{ from: toDate(from), to: toDate(to) }} presets={presets} disabledDays={(d) => toDay(d) > data.today} onChange={(r) => r?.from && r.to && setRange({ from: toDay(r.from), to: toDay(r.to) })} />
                <Button size="sm" shape="pill" variant="outline" className="bg-card" onClick={() => setEditing(true)}><LayoutGridIcon />Edit board</Button><Button size="sm" shape="pill" onClick={exportOrders} disabled={!now.orders.length}><DownloadIcon />Export</Button>
              </>}
            </div>
          </div>
          <WidgetBoard className="pb-6" widgets={widgets} value={board} onChange={keep} editing={editing} onEditingChange={setEditing} />
        </AppContent>
      </AppShell>
      <Drawer side="right" open={!!open} onOpenChange={(o) => !o && setOpen(undefined)} title={sheet?.title ?? ''} description={sheet?.more}>
        {sheet && (
          <div className="flex flex-col">
            {sheet.facts && <dl className="grid grid-cols-2 gap-x-4 gap-y-3 rounded-2xl bg-muted p-4 text-[13px]">{sheet.facts.map(([k, v]) => <div key={k}><dt className="text-xs text-muted-foreground">{k}</dt><dd className="font-medium tabular-nums">{v}</dd></div>)}</dl>}
            {(sheet.act || sheet.call) && <div className="mt-3 flex gap-2">
              {sheet.act && <Button size="sm" className="flex-1" disabled={done.includes(did!)} onClick={() => { onAct?.(sheet.act!.does); setDone([...done, did!]); toast.success(sheet.act!.done); }}>{done.includes(did!) ? sheet.act.done : sheet.act.label}</Button>}
              {sheet.call && <Button size="sm" variant="outline" asChild className={sheet.act ? '' : 'flex-1'}><a href={`tel:${sheet.call.replace(/\s/g, '')}`}><PhoneIcon />Call</a></Button>}
            </div>}
            {sheet.heading && <h3 className="mt-5 text-[13px] font-semibold">{sheet.heading}</h3>}
            <Rows rows={sheet.rows} open={setOpen} />
          </div>
        )}
      </Drawer>
      <Toaster />
    </div>
  );
}

const draw = (d: string, fill: string) => <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="stroke-foreground/75"><path d={fill} className="fill-primary/20" stroke="none" /><path d={d} /></svg>;
/** A supplier of tableware with seven months of orders. Swap it for your own. */
export function demoData(today: string): AnalyticsData {
  let s = 20011;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const goods: [string, number, number, number, number, React.ReactNode][] = [ // name, price, cost, usual quantity, days the stock lasts, picture
    ['Stoneware mug, 300 ml', 340, 190, 24, 11, draw('M5 7h11v9a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3zM16 9h1.5a2.5 2.5 0 0 1 0 5H16', 'M5 11h11v5a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z')],
    ['Espresso cup, 80 ml', 210, 118, 36, 5, draw('M6 9h9v3.5a4 4 0 0 1-4 4h-1a4 4 0 0 1-4-4zM15 10h1a2 2 0 0 1 0 4h-1.2M4 19h13', 'M6 12h9v.5a4 4 0 0 1-4 4h-1a4 4 0 0 1-4-4z')],
    ['Oak serving board', 920, 560, 8, 34, draw('M12 3a2 2 0 0 1 2 2v3h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2V5a2 2 0 0 1 2-2zM9.5 12v5M12 11.5v4', 'M6 14h12v5a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z')],
    ['Glass carafe, 1 litre', 640, 370, 10, 22, draw('M9.5 3h5M10 3v5l-3 5.5V19a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-5.5L14 8V3', 'M7 14h10v5a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z')],
    ['Steel milk jug, 600 ml', 780, 455, 6, 41, draw('M7 5h9l1.5 3-1 11.5a1.5 1.5 0 0 1-1.5 1.5H8.5A1.5 1.5 0 0 1 7 19.5zM7 5 5 7M7 9H5v6h2', 'M7 12h10l-.6 7.5A1.5 1.5 0 0 1 15 21H8.5A1.5 1.5 0 0 1 7 19.5z')],
    ['Linen napkins, set of 4', 480, 240, 14, 9, draw('M4 7l8-3 8 3v10l-8 3-8-3zM4 7l8 3 8-3M12 10v10', 'M12 10l8-3v10l-8 3z')],
    ['Dinner plate, 27 cm', 390, 225, 24, 28, draw('M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z')],
    ['Bamboo tray, large', 860, 540, 5, 53, draw('M3 10h18l-2 7H5zM8 10V8.5A1.5 1.5 0 0 1 9.5 7h5A1.5 1.5 0 0 1 16 8.5V10', 'M4 13.5h16L19 17H5z')],
  ];
  const names = ['Blue Door', 'Little Fern', 'Old Mill', 'Harbour', 'Sunday', 'Copper Pot', 'Maple', 'North Lane', 'Paper Boat', 'Third Street', 'Juniper', 'Lantern', 'Red Bicycle', 'Tamarind', 'Quiet Corner', 'Banyan', 'Saltwater', 'Fig and Fennel', 'Morning Glory', 'Half Moon', 'Cedar', 'Pepper Tree', 'Lighthouse', 'Mango Grove', 'Clay Oven', 'Bright Side', 'Garden Gate', 'Silver Spoon', 'Long Table', 'Monsoon', 'Riverbend', 'Two Sparrows', 'Hilltop', 'Olive Branch', 'Station Road', 'Kingfisher', 'White Lotus', 'Courtyard', 'Sea Breeze', 'Firefly', 'Wild Honey', 'Brass Bell', 'Orchard', 'Tea Room'];
  const customers = names.map((name, i): Customer => { const [end, kind] = ([['Cafe', 'Cafes'], ['Hotel', 'Hotels'], ['Home Store', 'Shops'], ['Coffee', 'Cafes'], ['Kitchen', 'Cafes']] as const)[i % 5]!; return { id: `c${i + 1}`, name: `${name} ${end}`, kind, phone: `+91 98765 ${String(43210 + i * 7)}` }; });
  const orders: Order[] = [];
  customers.forEach((c, i) => {
    const wait = 4 + rnd() * 15, size = (c.kind === 'Hotels' ? 1.9 : c.kind === 'Shops' ? 1.3 : 0.8) * (0.7 + rnd() * 0.7), stops = i % 11 === 4 ? 32 + i : 0;
    for (let d = (i % 3 ? 212 : 92 - i * 2.1) - (i % 3 ? rnd() * wait : 0); d >= stops; d -= wait * (0.7 + rnd() * 0.6)) {
      let day = dayPlus(today, -Math.floor(d));
      if (weekday(day) > 4 && rnd() < 0.45) day = dayPlus(day, weekday(day) === 5 ? -1 : -5); // most weekend orders are placed on a weekday
      const from = Math.floor(rnd() * goods.length), kindsOf = 1 + Math.floor(rnd() * 3.4), age = dayGap(day, today), terms = 15;
      orders.push({ id: '', at: `${day}T${String(8 + Math.floor((rnd() + rnd()) * 5.4)).padStart(2, '0')}:${String(Math.floor(rnd() * 60)).padStart(2, '0')}`, customer: c.id, due: (age < terms ? rnd() < 0.6 : age < 50 && rnd() < 0.1) ? dayPlus(day, terms) : undefined,
        items: Array.from({ length: kindsOf }, (_, k) => { const g = (from + k * 3) % goods.length; return [`p${g + 1}`, Math.max(2, Math.round((goods[g]![3] * size * (0.7 + rnd() * 0.6) * (1.25 - Math.max(0, d) / 640)) / 2) * 2), goods[g]![1]] as const; }) });
    }
  });
  orders.sort((a, b) => (a.at < b.at ? -1 : 1)).forEach((o, i) => { o.id = `SO-${1041 + i}`; });
  const data: AnalyticsData = { name: 'Fernhill', user: 'Maya Iyer', today, customers, orders, products: goods.map(([name, , cost, , , picture], i) => ({ id: `p${i + 1}`, name, cost, stock: 0, picture })), goals: { month: 0, again: 0.7 } };
  const { items } = report(data, dayPlus(today, -29), today), { sales } = report(data, dayPlus(today, -59), dayPlus(today, -30));
  return { ...data, products: data.products.map((p, i) => ({ ...p, stock: Math.round(((items.get(p.id)?.sold ?? 0) / 30) * goods[i]![4]) })), goals: { ...data.goals, month: Math.round((sales * 1.12) / 50000) * 50000 } };
}

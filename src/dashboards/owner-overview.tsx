'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Drawer } from '@/components/ui/drawer';
import { formatCurrency } from '@/components/ui/format';
import { ArrowDownIcon, ArrowUpIcon, CheckCircleIcon, DownloadIcon, XIcon } from '@/components/ui/icons';
import { SearchInput } from '@/components/ui/search-input';
import { Segmented } from '@/components/ui/segmented';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Toaster, toast } from '@/components/ui/toast';
import { cn } from '@/lib/utils';

// Every date is yyyy-mm-dd, every amount is in rupees.
export interface Invoice { id: string; customer: string; branch: string; day: string; due: string; amount: number; paid: number }
export interface Payment { id: string; invoice: string; customer: string; branch: string; day: string; way: string; amount: number }
/** An order that has not gone out yet. */
export interface Order { id: string; customer: string; branch: string; promised: string; items: string; amount: number }
/** `perDay` is what you use or sell a day, `wait` how many days the supplier takes. `ordered` when new stock is on its way. */
export interface Stock { id: string; item: string; branch: string; left: number; perDay: number; wait: number; ordered?: boolean }
export interface Approval { id: string; what: string; from: string; amount: number }
export interface Books { invoices: Invoice[]; payments: Payment[]; orders: Order[]; stock: Stock[]; approvals: Approval[] }
export type Act = 'approve' | 'refuse' | 'remind' | 'send' | 'order';
export type Period = 'week' | 'month' | 'last' | 'quarter';

const plus = (day: string, n: number) => new Date(Date.parse(day) + n * 864e5).toISOString().slice(0, 10);
const between = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
const say = (day: string, o: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' }) => new Date(day).toLocaleDateString('en-GB', { timeZone: 'UTC', ...o });
const count = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const short = (n: number) => formatCurrency(n, { compact: true });
const sum = (xs: readonly { amount: number }[]) => xs.reduce((a, x) => a + x.amount, 0);

// Demo data: a furniture maker with three branches, June to today. Swap it for your own rows.
const TODAY = '2026-12-24', START = '2026-06-22';
const CUSTOMERS = ['Harbour House', 'Mint Cafe', 'Orbit Labs', 'Lotus School', 'Peak Dental', 'Delta Gym', 'Kite Studio', 'Sage Clinic', 'Fernway Homes', 'Cedar Hotels', 'Blue Door Rentals', 'Mango Books', 'Pearl Salon', 'Summit Coworking'];
const BRANCHES = ['Pune', 'Mumbai', 'Nashik'];
const DEMO: Books = (() => {
  const invoices: Invoice[] = [], payments: Payment[] = [];
  const all = between(START, TODAY);
  for (let d = 0; d <= all; d++) {
    const day = plus(START, d);
    if (new Date(day).getUTCDay() === 0) continue;
    for (let i = 0; i < 2 + ((d * 5) % 4); i++) {
      const r = (d * 41 + i * 67 + d * i * 5) % 101, id = `INV-${2400 + invoices.length}`, customer = CUSTOMERS[(r + i) % 14]!, branch = BRANCHES[(r % 7) % 3]!;
      const amount = 18_000 + r * 1_450 + (r % 13 === 0 ? 120_000 : 0), wait = [0, 15, 30][r % 3]!, slow = r % 19 === 3 && d > all - 70 && d < all - 8, half = r % 31 === 7 && d > all - 40;
      const on = plus(day, slow ? 999 : Math.max(0, wait - 6 + (r % 8))), paid = on > TODAY ? 0 : half ? Math.round(amount / 2) : amount;
      invoices.push({ id, customer, branch, day, due: plus(day, wait), amount, paid });
      if (paid) payments.push({ id: `PAY-${900 + payments.length}`, invoice: id, customer, branch, day: on, way: ['UPI', 'Bank transfer', 'Cheque'][r % 3]!, amount: paid });
    }
  }
  const orders = [[-2, 'Cedar Hotels', '24 bedside tables', 312_000], [-1, 'Pearl Salon', '6 salon chairs', 84_000], [0, 'Mint Cafe', '18 cafe chairs', 99_000], [0, 'Orbit Labs', '12 standing desks', 276_000], [0, 'Mango Books', '9 book shelves', 121_500], [1, 'Lotus School', '60 classroom chairs', 186_000], [2, 'Summit Coworking', '20 desks', 390_000], [2, 'Kite Studio', '4 drafting tables', 92_000], [4, 'Delta Gym', '10 benches', 65_000], [5, 'Fernway Homes', '3 wardrobes', 141_000], [7, 'Harbour House', '40 dining chairs', 220_000], [11, 'Blue Door Rentals', '15 sofa beds', 495_000]] as const;
  const stock = [['Office chair, black', 34, 11, 5], ['Teak plank, 6 ft', 90, 8, 14], ['Drawer slides', 410, 62, 6], ['Foam block, 4 in', 28, 9, 7], ['Steel legs, set', 160, 14, 10], ['Wood glue, 5 kg', 22, 2, 4], ['Walnut veneer', 75, 4, 12], ['Desk lamp', 64, 3, 9], ['Cafe chair', 140, 6, 8], ['Bed frame, queen', 31, 1, 15], ['Fabric, grey', 520, 15, 10], ['Packing foam', 900, 24, 3]] as const;
  return {
    invoices, payments,
    orders: orders.map(([n, customer, items, amount], i) => ({ id: `SO-${3310 + i}`, customer, branch: BRANCHES[i % 3]!, promised: plus(TODAY, n), items, amount })),
    stock: stock.map(([item, left, perDay, wait], i) => ({ id: `ITM-${40 + i}`, item, branch: BRANCHES[i % 3]!, left, perDay, wait })),
    approvals: [{ id: 'B-931', what: 'Foam and fabric', from: 'Foam Works', amount: 410_000 }, { id: 'B-932', what: 'Mall hoarding, January', from: 'City Media', amount: 240_000 }, { id: 'EXP-77', what: 'Travel to the Mumbai fair', from: 'Asha Kulkarni', amount: 18_400 }],
  };
})();

/** The days a period covers, and the days it is compared with. "This month" is compared with the same days of last month. */
export function periodOf(period: Period, today: string) {
  const first = `${today.slice(0, 8)}01`, lastEnd = plus(first, -1), lastFirst = `${lastEnd.slice(0, 8)}01`;
  if (period === 'week') return { from: plus(today, -6), to: today, end: today, step: 1, was: plus(today, -13), wasTo: plus(today, -7), wasEnd: plus(today, -7), than: 'the 7 days before' };
  if (period === 'quarter') return { from: plus(today, -90), to: today, end: today, step: 7, was: plus(today, -181), wasTo: plus(today, -91), wasEnd: plus(today, -91), than: 'the 13 weeks before' };
  if (period === 'last') { const e = plus(lastFirst, -1); return { from: lastFirst, to: lastEnd, end: lastEnd, step: 1, was: `${e.slice(0, 8)}01`, wasTo: e, wasEnd: e, than: say(e, { month: 'long' }) }; }
  const same = plus(lastFirst, Number(today.slice(8)) - 1);
  return { from: first, to: today, end: plus(`${plus(first, 31).slice(0, 8)}01`, -1), step: 1, was: lastFirst, wasTo: same > lastEnd ? lastEnd : same, wasEnd: lastEnd, than: `the same days of ${say(lastFirst, { month: 'long' })}` };
}
const inside = <T extends { day: string }>(rows: readonly T[], from: string, to: string) => rows.filter((r) => r.day >= from && r.day <= to);

/** How long an item lasts, whether it runs out before new stock can arrive, and how many to order for the wait plus two weeks. */
export function stockAdvice(s: Stock) {
  const days = s.perDay > 0 ? Math.floor(s.left / s.perDay) : Infinity;
  return { days, short: !s.ordered && days < s.wait, order: Math.max(0, Math.ceil(s.perDay * (s.wait + 14) - s.left)) };
}

type Tone = 'good' | 'bad' | 'warn' | 'plain';
interface Row { id: string; group: string; name: string; more: string; when: string; whenAt: number; state: string; tone: Tone; value: string; n: number; facts: [string, string][]; act?: { kind: Act; label: string; done: string } }
interface Column { key: string; label: string; full: string; value: number; mark?: number; tone?: Tone; quiet?: boolean }
interface View { id: string; label: string; /** Heading of the table, if it lists more than the figure counts. */ list?: string; value: string; note: string; up?: boolean; tone: Tone; says: string; /** What the mark on each column means. */ mark?: string; /** Draw the running total, and this total at the end if there is a target. */ climb?: boolean; goal?: number; money: boolean; heads: [string, string, string, string]; columns: Column[]; rows: Row[]; none: string }

const dots: Record<Tone, string> = { good: 'bg-success', bad: 'bg-destructive', warn: 'bg-warning', plain: 'bg-muted-foreground/50' };
const link = 'rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring';

/** One round number at or above the tallest column, so the scale reads well. */
const roundUp = (n: number, whole: boolean) => { const p = 10 ** Math.floor(Math.log10(Math.max(n, 1))); return (whole ? [2, 4, 6, 8, 10] : [1, 1.5, 2, 3, 4, 5, 6, 8, 10]).map((m) => m * p).find((m) => m >= n)!; };
/** Safe for spreadsheets: quotes are doubled, and a cell cannot start a formula. */
export const csvCell = (v: string | number) => { const s = String(v); return `"${(typeof v === 'string' && /^[=+\-@\t\r]/.test(s) ? `'${s}` : s).replace(/"/g, '""')}"`; };

function Chart({ view, picked, onPick }: { view: View; picked?: string; onPick: (key?: string) => void }) {
  const [over, setOver] = React.useState<string>();
  const cols = view.columns, many = cols.length > 14, lit = over ?? picked;
  const text = (n: number) => (view.money ? short(n) : `${Math.round(n * 10) / 10}`);
  let a = 0, b = 0;
  const run = cols.map((c) => ({ now: (a += c.value), was: (b += c.mark ?? 0) })), last = cols.filter((c) => !c.quiet).length - 1;
  const most = Math.max(1, ...cols.map((c) => c.value));
  const top = roundUp(view.climb ? Math.max(a, b, view.goal ?? 0) : Math.max(most, ...cols.map((c) => c.mark ?? 0)), !view.money);
  const x = (i: number) => ((i + 0.5) / cols.length) * 100, y = (n: number) => 100 - (n / top) * 100;
  const line = (of: 'now' | 'was', to: number) => run.slice(0, to + 1).map((r, i) => `${i ? 'L' : 'M'}${x(i)} ${y(r[of])}`).join('');
  const walk = (e: React.KeyboardEvent<HTMLElement>) => {
    const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!by) return;
    e.preventDefault();
    const all = [...e.currentTarget.querySelectorAll<HTMLElement>('button')];
    all[all.indexOf(e.target as HTMLElement) + by]?.focus();
  };
  return (
    <div className="text-xs text-muted-foreground tabular-nums">
      <div className="relative">
        {[1, 0.5, 0].map((p) => <span key={p} aria-hidden className={cn('absolute inset-x-0 border-t', p && 'border-dashed')} style={{ top: `${(1 - p) * 15}rem` }}>{p > 0 && <span className="absolute bottom-0.5 start-0">{text(top * p)}</span>}</span>)}
        {view.climb && last >= 0 && (
          <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-60 w-full overflow-visible text-primary rtl:-scale-x-100 [&_path]:[vector-effect:non-scaling-stroke]" fill="none" strokeLinejoin="round" strokeLinecap="round">
            <path d={line('was', cols.filter((c) => c.mark !== undefined).length - 1)} className="stroke-muted-foreground/60" strokeWidth={1.5} />
            <path d={`${line('now', last)}L${x(last)} 100L${x(0)} 100Z`} className="fill-primary/8" />
            {view.goal && last < cols.length - 1 && <path d={`M${x(last)} ${y(run[last]!.now)}L${x(cols.length - 1)} ${y(view.goal)}`} stroke="currentColor" strokeWidth={1.5} strokeDasharray="2 5" />}
            <path d={line('now', last)} stroke="currentColor" strokeWidth={2.5} />
          </svg>
        )}
        <div role="group" aria-label={`${view.label}. Arrow keys move along the chart, Enter filters the table.`} onKeyDown={walk} onPointerLeave={() => setOver(undefined)} className={cn('relative flex', view.climb ? 'h-[19rem]' : 'h-60')}>
          {cols.map((c, i) => {
            const on = c.key === lit, at = view.climb ? y(run[i]!.now) * 0.15 : 0;
            return (
              <button key={c.key} type="button" tabIndex={(picked ? c.key === picked : !i) ? 0 : -1} disabled={c.quiet} aria-pressed={c.key === picked} aria-label={`${c.full}, ${text(c.value)}`}
                onClick={() => onPick(c.key === picked ? undefined : c.key)} onPointerEnter={() => setOver(c.quiet ? undefined : c.key)} onFocus={() => setOver(c.key)} onBlur={() => setOver(undefined)}
                className="relative flex h-full min-w-0 flex-1 items-end justify-center rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <span className={cn('max-w-14 rounded-t-[4px] transition-[height,opacity] duration-(--dur-base) ease-out', c.tone === 'bad' ? 'bg-destructive' : c.tone === 'warn' ? 'bg-warning' : 'bg-primary', many ? 'w-[64%]' : 'w-[52%]', (view.climb ? !on : lit && !on) && 'opacity-30')} style={{ height: view.climb ? `${(Math.max(0, c.value) / most) * 2.75}rem` : `${Math.max(c.value > 0 ? 1.5 : 0, (c.value / top) * 100)}%` }} />
                {!view.climb && !!c.mark && <span aria-hidden className="absolute h-0.5 w-[68%] max-w-18 rounded-full bg-foreground/70 ring-2 ring-background" style={{ bottom: `${(c.mark / top) * 100}%` }} />}
                {(on || (view.climb && i === last && !lit)) && view.climb && <>{on && <span className="absolute top-0 h-60 border-s border-foreground/30" />}<span className="absolute size-3 -translate-y-1/2 rounded-full bg-primary ring-[3px] ring-background" style={{ top: `${at}rem` }} /></>}
                {on && (
                  <span className={cn('pointer-events-none absolute z-10 grid gap-0.5 whitespace-nowrap rounded-lg bg-foreground px-3 py-2 text-start text-xs text-background shadow-lg', i < cols.length / 2 ? 'start-1/2 ms-3' : 'end-1/2 me-3')} style={view.climb ? { top: `${Math.max(0, Math.min(at - 2, 9))}rem` } : { bottom: `${Math.min(76, (c.value / top) * 100)}%` }}>
                    <b className="font-semibold">{c.full}</b>
                    {view.climb ? <><span>{text(c.value)} {many ? 'that day' : 'then'}</span><span>{text(run[i]!.now)} so far</span>{c.mark !== undefined && <span className="opacity-75">{text(run[i]!.was)} by then in {view.mark!.replace(/^The /, 'the ')}</span>}</> : <span>{text(c.value)}{c.mark ? `, new stock takes ${c.mark}` : ''}</span>}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
      <div aria-hidden className="mt-2 flex border-t pt-2">{cols.map((c, i) => <span key={c.key} className={cn('min-w-0 flex-1 text-center leading-tight', c.key === lit && 'font-medium text-foreground', many ? 'whitespace-nowrap' : 'line-clamp-2 px-0.5')}>{many && i % 5 ? '' : c.label}</span>)}</div>
      {view.mark && <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1">
        {view.climb && <span className="flex items-center gap-2"><span className="h-0.5 w-4 rounded-full bg-primary" />Running total</span>}
        <span className="flex items-center gap-2"><span className={cn('h-0.5 w-4 rounded-full', view.climb ? 'bg-muted-foreground/60' : 'bg-foreground/70')} />{view.mark}</span>
        {view.goal && <span className="flex items-center gap-2"><span className="w-4 border-t-2 border-dotted border-primary" />To reach {short(view.goal)}</span>}
      </div>}
    </div>
  );
}

/**
 * The first screen an owner opens. Wants plain rows (invoices, payments, open orders, stock, approvals) and works everything else out.
 * `onAct` is called when something is approved, refused, reminded, sent or ordered; give back new `books` when it is saved.
 */
export default function OwnerOverview({ books = DEMO, today = TODAY, target = 9_000_000, onAct }: { books?: Books; today?: string; /** Sales you want this month. 0 for none. */ target?: number; onAct?: (act: Act, id: string) => void }) {
  const [branch, setBranch] = React.useState('all');
  const [period, setPeriod] = React.useState<Period>('month');
  const [tab, setTab] = React.useState('sales');
  const [group, setGroup] = React.useState<string>();
  const [find, setFind] = React.useState('');
  const [sort, setSort] = React.useState<{ by: 'name' | 'whenAt' | 'n'; down: boolean }>({ by: 'whenAt', down: true });
  const [rowsShown, setRowsShown] = React.useState(8);
  const [open, setOpen] = React.useState<Row>();
  const [did, setDid] = React.useState<Record<string, Act>>({});
  React.useEffect(() => setDid({}), [books]);
  const id = React.useId();

  const mine = <T extends { branch: string }>(rows: readonly T[]) => (branch === 'all' ? rows : rows.filter((r) => r.branch === branch));
  const branches = [...new Set([...books.invoices, ...books.orders, ...books.stock].map((r) => r.branch))].sort();
  const act = (kind: Act, key: string, done: string) => { setDid((d) => ({ ...d, [key]: kind })); setOpen(undefined); toast.success(done); onAct?.(kind, key); };

  const p = periodOf(period, today);
  const invoices = mine(books.invoices), payments = mine(books.payments);
  const orders = mine(books.orders).filter((o) => did[o.id] !== 'send');
  const stock = mine(books.stock).map((s) => (did[s.id] === 'order' ? { ...s, ordered: true } : s)).map((s) => ({ ...s, ...stockAdvice(s) })).sort((a, b) => a.days - b.days);
  const approvals = books.approvals.filter((a) => !did[a.id]);
  const owed = invoices.filter((i) => i.amount > i.paid && i.day <= today).map((i) => ({ ...i, left: i.amount - i.paid, late: between(i.due, today) }));
  const late = owed.filter((i) => i.late > 0).sort((a, b) => b.left - a.left), overdue = orders.filter((o) => o.promised < today), dueNow = orders.filter((o) => o.promised === today), low = stock.filter((s) => s.short);
  const owes = (rows: typeof owed) => rows.reduce((a, i) => a + i.left, 0);

  // columns over time, each with the matching days of the period before as its mark
  const slots = Array.from({ length: Math.ceil((between(p.from, p.end) + 1) / p.step) }, (_, i) => ({ from: plus(p.from, i * p.step), to: plus(p.from, (i + 1) * p.step - 1), was: plus(p.was, i * p.step) }));
  const time = (rows: readonly { day: string; amount: number }[]): Column[] => slots.map((s) => {
    const was = inside(rows, s.was, [plus(s.was, p.step - 1), p.wasEnd].sort()[0]!);
    return { key: s.from, label: period === 'week' ? say(s.from, { weekday: 'short' }) : p.step === 1 ? String(Number(s.from.slice(8))) : say(s.from), full: p.step === 1 ? say(s.from, { weekday: 'short', day: 'numeric', month: 'short' }) : `${say(s.from)} to ${say(s.to)}`, value: sum(inside(rows, s.from, s.to)), mark: s.was > p.wasEnd ? undefined : sum(was), quiet: s.from > p.to };
  });
  const slotOf = (day: string) => slots.find((s) => day >= s.from && day <= s.to)?.from ?? '';
  const oldest = [...invoices, ...payments].reduce((a, r) => (r.day < a ? r.day : a), today);
  const than = period === 'month' || period === 'last' ? say(p.was, { month: 'short' }) : 'before';
  // only a period you have all the rows of is fair to compare with
  const change = (now: number, was: number) => (was > 0 && oldest <= plus(p.was, 3) ? { note: `${Math.abs(Math.round((now / was - 1) * 100))}% ${now < was ? 'less' : 'more'} than ${than}`, up: now >= was, tone: (now < was ? 'bad' : 'good') as Tone } : { note: 'Nothing to compare', tone: 'plain' as Tone });

  const sold = inside(invoices, p.from, p.to), got = inside(payments, p.from, p.to), soldSum = sum(sold), gotSum = sum(got);
  const daysLeft = slots.filter((s) => s.from > p.to && new Date(s.from).getUTCDay() !== 0).length, best = time(invoices).reduce<Column | undefined>((a, c) => (c.value > (a?.value ?? 0) ? c : a), undefined);
  const gap = target - soldSum, toTarget = period === 'month' && branch === 'all' && target > 0;

  const before = period === 'month' || period === 'last' ? say(p.was, { month: 'long' }) : p.than[0]!.toUpperCase() + p.than.slice(1);

  const views: View[] = [
    {
      id: 'sales', label: 'Sales', value: short(soldSum), ...change(soldSum, sum(inside(invoices, p.was, p.wasTo))), money: true, climb: true, goal: toTarget && gap > 0 ? target : undefined, mark: before, columns: time(invoices), none: 'No sales in this period.', heads: ['Customer', 'Billed', 'Payment', 'Amount'],
      says: !soldSum ? 'Nothing sold in this period yet.' : toTarget ? (gap <= 0 ? `${say(today, { month: 'long' })} is ${short(-gap)} over its target.` : daysLeft ? `${short(gap)} to go this month. ${short(gap / daysLeft)} a day gets you there.` : `${say(today, { month: 'long' })} ends ${short(gap)} short of its target.`) : `Best was ${best?.full}, with ${short(best?.value ?? 0)}.`,
      rows: sold.map((i) => { const left = i.amount - i.paid, over = between(i.due, today); return { id: i.id, group: slotOf(i.day), name: i.customer, more: `${i.id}, ${i.branch}`, when: say(i.day), whenAt: Date.parse(i.day), state: !left ? 'Paid' : over > 0 ? `${count(over, 'day')} late` : i.paid ? 'Part paid' : `Due ${say(i.due)}`, tone: !left ? 'good' : over > 0 ? 'bad' : 'plain', value: formatCurrency(i.amount), n: i.amount, facts: [['Billed', say(i.day)], ['Due', say(i.due)], ['Paid', formatCurrency(i.paid)], ['Left to pay', formatCurrency(left)], ['Branch', i.branch]] }; }),
    },
    {
      id: 'received', label: 'Money received', value: short(gotSum), ...change(gotSum, sum(inside(payments, p.was, p.wasTo))), money: true, climb: true, mark: before, columns: time(payments), none: 'No money came in during this period.', heads: ['Customer', 'Received', 'How', 'Amount'],
      says: gotSum >= soldSum ? `More came in than you billed: ${short(gotSum)} against ${short(soldSum)}.` : `You billed ${short(soldSum)} and ${short(gotSum)} came in.`,
      rows: got.map((r) => ({ id: r.id, group: slotOf(r.day), name: r.customer, more: `${r.id}, ${r.branch}`, when: say(r.day), whenAt: Date.parse(r.day), state: r.way, tone: 'plain', value: formatCurrency(r.amount), n: r.amount, facts: [['Received', say(r.day)], ['How', r.way], ['For invoice', r.invoice], ['Branch', r.branch]] })),
    },
    {
      id: 'unpaid', label: 'Unpaid bills', value: short(owes(owed)), note: late.length ? `${short(owes(late))} is late` : 'Nothing late', tone: late.length ? 'bad' : 'good', money: true, none: 'Every bill is paid.', heads: ['Customer', 'Due', 'Status', 'Left to pay'],
      says: late.length ? `${count(late.length, 'bill')} ${late.length === 1 ? 'is' : 'are'} late. ${late[0]!.customer} owes the most, ${short(late[0]!.left)}.` : 'No bill is late.',
      columns: ([['Not due yet', -Infinity, 0], ['1 to 15 days late', 1, 15], ['16 to 30 days late', 16, 30], ['31 to 60 days late', 31, 60], ['Over 60 days late', 61, Infinity]] as const).map(([label, a, b]) => ({ key: label, label, full: label, value: owes(owed.filter((i) => i.late >= a && i.late <= b)), tone: a > 0 ? 'bad' : 'plain' })),
      rows: owed.map((i) => ({ id: i.id, group: i.late <= 0 ? 'Not due yet' : i.late <= 15 ? '1 to 15 days late' : i.late <= 30 ? '16 to 30 days late' : i.late <= 60 ? '31 to 60 days late' : 'Over 60 days late', name: i.customer, more: `${i.id}, ${i.branch}`, when: say(i.due), whenAt: Date.parse(i.due), state: did[i.id] ? 'Reminded today' : i.late > 0 ? `${count(i.late, 'day')} late` : i.late ? `In ${count(-i.late, 'day')}` : 'Due today', tone: did[i.id] ? 'plain' : i.late > 0 ? 'bad' : 'plain', value: formatCurrency(i.left), n: i.left, facts: [['Billed', say(i.day)], ['Due', say(i.due)], ['Bill', formatCurrency(i.amount)], ['Paid', formatCurrency(i.paid)], ['Branch', i.branch]], act: did[i.id] ? undefined : { kind: 'remind', label: 'Send a reminder', done: `Reminder sent to ${i.customer}` } })),
    },
    {
      id: 'orders', label: 'Orders to send', value: String(orders.length), note: overdue.length ? `${overdue.length} should have gone` : dueNow.length ? `${dueNow.length} go today` : 'All on time', tone: overdue.length ? 'bad' : 'good', money: false, none: 'Every order has gone out.', heads: ['Customer', 'Promised', 'Status', 'Amount'],
      says: !orders.length ? 'Every order has gone out.' : overdue.length ? `${count(overdue.length, 'order')} should have gone out already, and ${dueNow.length || 'none'} ${dueNow.length === 1 ? 'goes' : 'go'} today.` : dueNow.length ? `${count(dueNow.length, 'order')} ${dueNow.length === 1 ? 'goes' : 'go'} out today.` : 'Nothing has to go out today.',
      columns: [{ key: 'Late', label: 'Late', full: 'Late', value: overdue.length, tone: 'bad' as Tone }, ...Array.from({ length: 7 }, (_, i) => { const d = plus(today, i); return { key: d, label: i ? say(d, { weekday: 'short', day: 'numeric' }) : 'Today', full: i ? say(d, { weekday: 'long', day: 'numeric', month: 'short' }) : 'Today', value: orders.filter((o) => o.promised === d).length }; }), { key: 'Later', label: 'Later', full: 'Later', value: orders.filter((o) => o.promised > plus(today, 6)).length }],
      rows: orders.map((o) => { const n = between(today, o.promised); return { id: o.id, group: n < 0 ? 'Late' : n > 6 ? 'Later' : o.promised, name: o.customer, more: `${o.items}, ${o.branch}`, when: say(o.promised), whenAt: Date.parse(o.promised), state: n < 0 ? `${count(-n, 'day')} late` : n ? `In ${count(n, 'day')}` : 'Today', tone: n < 0 ? 'bad' : n ? 'plain' : 'warn', value: formatCurrency(o.amount), n: o.amount, facts: [['Order', o.id], ['Items', o.items], ['Promised', say(o.promised)], ['Branch', o.branch]], act: { kind: 'send', label: 'Mark as sent', done: `${o.id} to ${o.customer} is sent` } }; }),
    },
    {
      id: 'stock', label: 'Low stock', list: 'All stock', value: String(low.length), note: low.length ? 'Order these now' : 'Enough of everything', tone: low.length ? 'bad' : 'good', money: false, mark: 'Days until new stock can arrive', none: 'No stock items yet.', heads: ['Item', 'Lasts', 'Status', 'In stock'],
      says: low.length ? `${count(low.length, 'item')} ${low.length === 1 ? 'runs' : 'run'} out before new stock can arrive.` : 'Everything lasts until new stock can arrive.',
      columns: stock.filter((s) => s.days < Infinity).slice(0, 10).map((s) => ({ key: s.id, label: s.item, full: `${s.item}, days left`, value: s.days, mark: s.wait, tone: s.short ? 'bad' : 'plain' })),
      rows: stock.map((s) => ({ id: s.id, group: s.id, name: s.item, more: `${s.id}, ${s.branch}`, when: s.days === Infinity ? 'Not used' : count(s.days, 'day'), whenAt: s.days, state: s.ordered ? 'On order' : s.short ? `Order ${s.order}` : 'Enough', tone: s.ordered ? 'plain' : s.short ? 'bad' : 'good', value: String(s.left), n: s.left, facts: [['In stock', String(s.left)], ['Used a day', String(s.perDay)], ['Supplier takes', count(s.wait, 'day')], ['Branch', s.branch]], act: s.ordered || !s.order ? undefined : { kind: 'order', label: `Order ${s.order}`, done: `${s.order} ordered: ${s.item}` } })),
    },
  ];
  const view = views.find((v) => v.id === tab)!;
  const pickedColumn = view.columns.find((c) => c.key === group);
  const q = find.trim().toLowerCase();
  const rows = view.rows.filter((r) => (!pickedColumn || r.group === pickedColumn.key) && (!q || `${r.name} ${r.more} ${r.state}`.toLowerCase().includes(q)))
    .sort((a, b) => (sort.by === 'name' ? a.name.localeCompare(b.name) : a[sort.by] === b[sort.by] ? 0 : a[sort.by] < b[sort.by] ? -1 : 1) * (sort.down ? -1 : 1));
  const go = (to: string, key?: string) => { setTab(to); setGroup(key); setFind(''); setRowsShown(8); setSort({ by: 'whenAt', down: to === 'sales' || to === 'received' }); };
  const save = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([[['Number', ...view.heads.slice(0, 1), 'Details', ...view.heads.slice(1)], ...rows.map((r) => [r.id, r.name, r.more, r.when, r.state, r.n])].map((l) => l.map(csvCell).join(',')).join('\r\n')], { type: 'text/csv' }));
    a.download = `${view.label.toLowerCase().replace(/ /g, '-')}-${today}.csv`; a.click(); URL.revokeObjectURL(a.href);
  };
  const onTabKey = (e: React.KeyboardEvent) => {
    const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!by) return;
    e.preventDefault();
    const to = views[(views.indexOf(view) + by + views.length) % views.length]!; go(to.id); document.getElementById(`${id}-${to.id}`)?.focus();
  };

  const asks = late.filter((i) => !did[i.id]);
  const needs = [
    { name: 'Approve', all: approvals.length, see: undefined, items: approvals.map((a) => ({ id: a.id, title: a.what, more: `${a.from}, ${formatCurrency(a.amount)}`, kind: 'approve' as Act, label: 'Approve', done: `Approved: ${a.what}`, no: true })) },
    { name: 'Send out', all: overdue.length + dueNow.length, see: 'orders', items: [...overdue, ...dueNow].map((o) => ({ id: o.id, title: o.customer, more: `${o.items}, ${o.promised < today ? `${count(between(o.promised, today), 'day')} late` : 'today'}`, kind: 'send' as Act, label: 'Sent', done: `${o.id} to ${o.customer} is sent`, no: false })) },
    { name: 'Order stock', all: low.length, see: 'stock', items: low.map((s) => ({ id: s.id, title: s.item, more: `Lasts ${count(s.days, 'day')}, new stock takes ${s.wait}`, kind: 'order' as Act, label: `Order ${s.order}`, done: `${s.order} ordered: ${s.item}`, no: false })) },
    { name: 'Ask for money', all: asks.length, see: 'unpaid', items: asks.map((i) => ({ id: i.id, title: i.customer, more: `${formatCurrency(i.left)}, ${count(i.late, 'day')} late`, kind: 'remind' as Act, label: 'Remind', done: `Reminder sent to ${i.customer}`, no: false })) },
  ].filter((n) => n.all);
  const total = needs.reduce((a, n) => a + n.all, 0);

  const head = (label: string, by: 'name' | 'whenAt' | 'n', end?: boolean) => (
    <TableHead aria-sort={sort.by === by ? (sort.down ? 'descending' : 'ascending') : 'none'} className={cn('px-0 pe-4 text-xs normal-case tracking-normal', end && 'pe-0 text-end')}>
      <button type="button" onClick={() => setSort({ by, down: sort.by === by ? !sort.down : by !== 'name' })} className={cn('inline-flex items-center gap-1 hover:text-foreground', link, sort.by === by && 'text-foreground')}>{label}{sort.by === by && (sort.down ? <ArrowDownIcon className="size-3" /> : <ArrowUpIcon className="size-3" />)}</button>
    </TableHead>
  );

  return (
    <div className="@container/page overflow-hidden bg-background text-foreground">
      <Toaster />
      <div className="grid @5xl/page:grid-cols-[minmax(0,1fr)_20.5rem] @5xl/page:grid-rows-[auto_1fr]">
        <div className="min-w-0 px-4 pt-6 @3xl/page:px-8">
          <header className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <h1 className="me-auto text-xl font-semibold tracking-tight">{say(today, { weekday: 'long', day: 'numeric', month: 'long' })}</h1>
            {branches.length > 1 && (
              <Select value={branch} onValueChange={(b) => { setBranch(b); setGroup(undefined); }}>
                <SelectTrigger aria-label="Branch" className="h-8 w-auto gap-1.5 border-transparent bg-transparent px-2 text-[13px] font-medium shadow-none hover:bg-secondary"><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="all">All branches</SelectItem>{branches.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}</SelectContent>
              </Select>
            )}
            <Segmented value={period} onValueChange={(v) => { setPeriod(v); setGroup(undefined); }} options={[{ value: 'week', label: '7 days' }, { value: 'month', label: 'Month' }, { value: 'last', label: 'Last month' }, { value: 'quarter', label: '13 weeks' }]} className="max-w-full overflow-x-auto" />
          </header>

          <div role="tablist" aria-label="Figures" onKeyDown={onTabKey} className="-mx-4 mt-7 flex overflow-x-auto border-b px-4 [scrollbar-width:none] @3xl/page:mx-0 @3xl/page:px-0">
            {views.map((v) => (
              <button key={v.id} id={`${id}-${v.id}`} type="button" role="tab" aria-selected={v === view} aria-controls={`${id}-panel`} tabIndex={v === view ? 0 : -1} onClick={() => go(v.id)}
                className={cn('group relative shrink-0 grow basis-36 pb-4 pe-5 text-start after:absolute after:inset-x-0 after:bottom-0 after:me-5 after:h-0.5 after:rounded-full after:bg-primary after:opacity-0 after:transition-opacity aria-selected:after:opacity-100', link)}>
                <span className="block text-[13px] text-muted-foreground transition-colors group-hover:text-foreground group-aria-selected:font-medium group-aria-selected:text-primary">{v.label}</span>
                <span className="mt-1 block text-[1.75rem] font-semibold leading-none tracking-tight tabular-nums">{v.value}</span>
                <span className={cn('mt-2 flex items-center gap-1 whitespace-nowrap text-xs', v.tone === 'bad' ? 'text-destructive' : v.tone === 'good' ? 'text-success' : 'text-muted-foreground')}>{v.up !== undefined ? v.up ? <ArrowUpIcon className="size-3" /> : <ArrowDownIcon className="size-3" /> : v.tone !== 'plain' && <span className={cn('size-1.5 rounded-full', dots[v.tone])} />}{v.note}</span>
              </button>
            ))}
          </div>

          <section id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-${view.id}`} className="pt-8">
            <p className="max-w-[40ch] text-2xl font-semibold leading-snug tracking-tight text-balance @3xl/page:text-[1.75rem]">{view.says}</p>
            <div className="mt-7">{view.columns.length ? <Chart key={view.id} view={view} picked={pickedColumn?.key} onPick={(k) => { setGroup(k); setRowsShown(8); }} /> : <p className="py-10 text-sm text-muted-foreground">{view.none}</p>}</div>
          </section>
        </div>

        <aside aria-label="Needs you" className="mt-10 bg-muted/70 px-4 py-6 @3xl/page:px-8 @5xl/page:row-span-2 @5xl/page:mt-0 @5xl/page:px-6">
          <h2 className="flex items-baseline gap-2 text-xl font-semibold tracking-tight">Needs you <span className="text-sm font-normal text-muted-foreground tabular-nums">{total}</span></h2>
          {!total && <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground"><CheckCircleIcon className="size-4 text-success" />Nothing is waiting for you.</p>}
          <div className="grid @3xl/page:grid-cols-2 @3xl/page:gap-x-10 @5xl/page:grid-cols-1">
            {needs.map((n) => (
              <section key={n.name} aria-labelledby={`${id}-${n.name}`} className="mt-7">
                <h3 id={`${id}-${n.name}`} className="flex items-center justify-between text-xs font-medium text-muted-foreground">{n.name}{n.see && n.all > 3 && <button type="button" onClick={() => go(n.see!)} className={cn('text-primary hover:underline', link)}>All {n.all}</button>}</h3>
                <ul className="mt-1.5">
                  {n.items.slice(0, 3).map((i) => (
                    <li key={i.id} className="flex items-center gap-2 py-2">
                      <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium" title={i.title}>{i.title}</span><span className="block truncate text-xs text-muted-foreground" title={i.more}>{i.more}</span></span>
                      {i.no && <Button variant="ghost" size="icon-sm" aria-label={`Say no to ${i.title}`} onClick={() => act('refuse', i.id, `Sent back: ${i.title}`)}><XIcon /></Button>}
                      <Button variant={i.no ? 'primary' : 'soft'} size="xs" className={i.no ? undefined : 'text-accent-foreground'} aria-label={`${i.label}, ${i.title}`} onClick={() => act(i.kind, i.id, i.done)}>{i.label}</Button>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </aside>

        <section aria-labelledby={`${id}-rows`} className="min-w-0 px-4 pb-8 pt-10 @3xl/page:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <h2 id={`${id}-rows`} className="me-auto flex items-center gap-2 text-base font-semibold tracking-tight">{view.list ?? view.label}
              {pickedColumn && <button type="button" onClick={() => setGroup(undefined)} className={cn('inline-flex items-center gap-1 bg-accent px-2 py-0.5 text-xs font-medium text-accent-foreground', link)}>{pickedColumn.full.replace(', days left', '')}<XIcon className="size-3" /><span className="sr-only">Clear</span></button>}
              <span className="text-sm font-normal text-muted-foreground tabular-nums">{rows.length}</span>
            </h2>
            <SearchInput value={find} onValueChange={setFind} placeholder={`Search ${(view.list ?? view.label).toLowerCase()}`} className="w-full @xl/page:w-60" />
            <Button variant="ghost" size="sm" onClick={save} disabled={!rows.length}><DownloadIcon />Export</Button>
          </div>
          <Table className="mt-3 text-sm" aria-labelledby={`${id}-rows`}>
            <TableHeader><TableRow className="hover:bg-transparent">{head(view.heads[0], 'name')}{head(view.heads[1], 'whenAt')}<TableHead className="px-0 pe-4 text-xs normal-case tracking-normal">{view.heads[2]}</TableHead>{head(view.heads[3], 'n', true)}</TableRow></TableHeader>
            <TableBody>
              {rows.slice(0, rowsShown).map((r) => (
                <TableRow key={r.id} onClick={() => setOpen(r)} className="group cursor-pointer">
                  <TableCell className="max-w-64 px-0 pe-4"><button type="button" onClick={(e) => { e.stopPropagation(); setOpen(r); }} className={cn('block max-w-full truncate font-medium group-hover:text-primary', link)}>{r.name}</button><span className="block truncate text-xs text-muted-foreground">{r.more}</span></TableCell>
                  <TableCell className="whitespace-nowrap px-0 pe-4 tabular-nums text-muted-foreground">{r.when}</TableCell>
                  <TableCell className="whitespace-nowrap px-0 pe-4"><span className="inline-flex items-center gap-2"><span aria-hidden className={cn('size-1.5 rounded-full', dots[r.tone])} />{r.state}</span></TableCell>
                  <TableCell className="px-0 text-end font-medium tabular-nums">{r.value}</TableCell>
                </TableRow>
              ))}
              {!rows.length && <TableRow className="hover:bg-transparent"><TableCell colSpan={4} className="px-0 py-10 text-muted-foreground">{q ? `Nothing matches "${find}".` : view.none}</TableCell></TableRow>}
            </TableBody>
          </Table>
          {rows.length > rowsShown && <Button variant="ghost" size="sm" className="-ms-3 mt-2" onClick={() => setRowsShown(rowsShown + 20)}>Show {Math.min(20, rows.length - rowsShown)} more</Button>}
        </section>
      </div>

      <Drawer open={!!open} onOpenChange={(o) => !o && setOpen(undefined)} side="right" title={open?.name ?? ''} description={open?.more}>
        {open && (
          <>
            <p className="text-4xl font-semibold tracking-tight tabular-nums">{open.value}</p>
            <p className="mt-2 flex items-center gap-2 text-sm"><span aria-hidden className={cn('size-1.5 rounded-full', dots[open.tone])} />{open.state}</p>
            <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-sm">{open.facts.map(([k, v]) => <React.Fragment key={k}><dt className="text-muted-foreground">{k}</dt><dd className="text-end font-medium tabular-nums">{v}</dd></React.Fragment>)}</dl>
            {open.act && <Button className="mt-8 w-full" onClick={() => act(open.act!.kind, open.id, open.act!.done)}>{open.act.label}</Button>}
          </>
        )}
      </Drawer>
    </div>
  );
}

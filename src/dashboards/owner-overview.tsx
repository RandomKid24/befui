'use client';

import * as React from 'react';
import { dayGap as between, dayPlus as plus, formatCurrency, formatDay as say, plural as count } from '@/components/ui/format';
import { Segmented } from '@/components/ui/segmented';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { WorkScreen, type WorkColumn, type WorkNeed, type WorkTone, type WorkView } from '@/components/ui/work-screen';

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

/**
 * The first screen an owner opens. Wants plain rows (invoices, payments, open orders, stock, approvals) and works everything else out.
 * `onAct` is called when something is approved, refused, reminded, sent or ordered; give back new `books` when it is saved.
 */
export default function OwnerOverview({ books = DEMO, today = TODAY, target = 9_000_000, onAct }: { books?: Books; today?: string; /** Sales you want this month. 0 for none. */ target?: number; onAct?: (act: Act, id: string) => void }) {
  const [branch, setBranch] = React.useState('all');
  const [period, setPeriod] = React.useState<Period>('month');
  const [did, setDid] = React.useState<Record<string, Act>>({});
  React.useEffect(() => setDid((d) => Object.fromEntries(Object.entries(d).filter(([, a]) => a === 'remind'))), [books]); // new data shows the rest by itself

  const mine = <T extends { branch: string }>(rows: readonly T[]) => (branch === 'all' ? rows : rows.filter((r) => r.branch === branch));
  const branches = [...new Set([...books.invoices, ...books.orders, ...books.stock].map((r) => r.branch))].sort();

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
  const time = (rows: readonly { day: string; amount: number }[]): WorkColumn[] => slots.map((s) => {
    const was = inside(rows, s.was, [plus(s.was, p.step - 1), p.wasEnd].sort()[0]!);
    return { key: s.from, label: period === 'week' ? say(s.from, { weekday: 'short' }) : p.step === 1 ? String(Number(s.from.slice(8))) : say(s.from), full: p.step === 1 ? say(s.from, { weekday: 'short', day: 'numeric', month: 'short' }) : `${say(s.from)} to ${say(s.to)}`, value: sum(inside(rows, s.from, s.to)), mark: s.was > p.wasEnd ? undefined : sum(was), quiet: s.from > p.to };
  });
  const slotOf = (day: string) => slots.find((s) => day >= s.from && day <= s.to)?.from ?? '';
  const oldest = [...invoices, ...payments].reduce((a, r) => (r.day < a ? r.day : a), today);
  const than = period === 'month' || period === 'last' ? say(p.was, { month: 'short' }) : 'before';
  // only a period you have all the rows of is fair to compare with
  const change = (now: number, was: number) => (was > 0 && oldest <= plus(p.was, 3) ? { note: `${Math.abs(Math.round((now / was - 1) * 100))}% ${now < was ? 'less' : 'more'} than ${than}`, up: now >= was, tone: (now < was ? 'bad' : 'good') as WorkTone } : { note: 'Nothing to compare', tone: 'plain' as WorkTone });

  const sold = inside(invoices, p.from, p.to), got = inside(payments, p.from, p.to), soldSum = sum(sold), gotSum = sum(got);
  const daysLeft = slots.filter((s) => s.from > p.to && new Date(s.from).getUTCDay() !== 0).length, best = time(invoices).reduce<WorkColumn | undefined>((a, c) => (c.value > (a?.value ?? 0) ? c : a), undefined);
  const gap = target - soldSum, toTarget = period === 'month' && branch === 'all' && target > 0;

  const before = period === 'month' || period === 'last' ? say(p.was, { month: 'long' }) : p.than[0]!.toUpperCase() + p.than.slice(1);

  const views: WorkView[] = [
    {
      id: 'sales', label: 'Sales', down: true, value: short(soldSum), ...change(soldSum, sum(inside(invoices, p.was, p.wasTo))), money: true, climb: true, goal: toTarget && gap > 0 ? target : undefined, mark: before, columns: time(invoices), none: 'No sales in this period.', heads: ['Customer', 'Billed', 'Payment', 'Amount'],
      says: !soldSum ? 'Nothing sold in this period yet.' : toTarget ? (gap <= 0 ? `${say(today, { month: 'long' })} is ${short(-gap)} over its target.` : daysLeft ? `${short(gap)} to go this month. ${short(gap / daysLeft)} a day gets you there.` : `${say(today, { month: 'long' })} ends ${short(gap)} short of its target.`) : `Best was ${best?.full}, with ${short(best?.value ?? 0)}.`,
      rows: sold.map((i) => { const left = i.amount - i.paid, over = between(i.due, today); return { id: i.id, group: slotOf(i.day), name: i.customer, more: `${i.id}, ${i.branch}`, when: say(i.day), whenAt: Date.parse(i.day), state: !left ? 'Paid' : over > 0 ? `${count(over, 'day')} late` : i.paid ? 'Part paid' : `Due ${say(i.due)}`, tone: !left ? 'good' : over > 0 ? 'bad' : 'plain', value: formatCurrency(i.amount), n: i.amount, facts: [['Billed', say(i.day)], ['Due', say(i.due)], ['Paid', formatCurrency(i.paid)], ['Left to pay', formatCurrency(left)], ['Branch', i.branch]] }; }),
    },
    {
      id: 'received', label: 'Money received', down: true, value: short(gotSum), ...change(gotSum, sum(inside(payments, p.was, p.wasTo))), money: true, climb: true, mark: before, columns: time(payments), none: 'No money came in during this period.', heads: ['Customer', 'Received', 'How', 'Amount'],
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
      id: 'orders', label: 'Orders to send', value: String(orders.length), note: overdue.length ? `${overdue.length} should have gone` : dueNow.length ? `${dueNow.length} go today` : 'All on time', tone: overdue.length ? 'bad' : 'good', none: 'Every order has gone out.', heads: ['Customer', 'Promised', 'Status', 'Amount'],
      says: !orders.length ? 'Every order has gone out.' : overdue.length ? `${count(overdue.length, 'order')} should have gone out already, and ${dueNow.length || 'none'} ${dueNow.length === 1 ? 'goes' : 'go'} today.` : dueNow.length ? `${count(dueNow.length, 'order')} ${dueNow.length === 1 ? 'goes' : 'go'} out today.` : 'Nothing has to go out today.',
      columns: [{ key: 'Late', label: 'Late', full: 'Late', value: overdue.length, tone: 'bad' as WorkTone }, ...Array.from({ length: 7 }, (_, i) => { const d = plus(today, i); return { key: d, label: i ? say(d, { weekday: 'short', day: 'numeric' }) : 'Today', full: i ? say(d, { weekday: 'long', day: 'numeric', month: 'short' }) : 'Today', value: orders.filter((o) => o.promised === d).length }; }), { key: 'Later', label: 'Later', full: 'Later', value: orders.filter((o) => o.promised > plus(today, 6)).length }],
      rows: orders.map((o) => { const n = between(today, o.promised); return { id: o.id, group: n < 0 ? 'Late' : n > 6 ? 'Later' : o.promised, name: o.customer, more: `${o.items}, ${o.branch}`, when: say(o.promised), whenAt: Date.parse(o.promised), state: n < 0 ? `${count(-n, 'day')} late` : n ? `In ${count(n, 'day')}` : 'Today', tone: n < 0 ? 'bad' : n ? 'plain' : 'warn', value: formatCurrency(o.amount), n: o.amount, facts: [['Order', o.id], ['Items', o.items], ['Promised', say(o.promised)], ['Branch', o.branch]], act: { kind: 'send', label: 'Mark as sent', done: `${o.id} to ${o.customer} is sent` } }; }),
    },
    {
      id: 'stock', label: 'Low stock', list: 'All stock', value: String(low.length), note: low.length ? 'Order these now' : 'Enough of everything', tone: low.length ? 'bad' : 'good', unit: ' days', mark: 'New stock takes', none: 'No stock items yet.', heads: ['Item', 'Lasts', 'Status', 'In stock'],
      says: low.length ? `${count(low.length, 'item')} ${low.length === 1 ? 'runs' : 'run'} out before new stock can arrive.` : 'Everything lasts until new stock can arrive.',
      columns: stock.filter((s) => s.days < Infinity).slice(0, 10).map((s) => ({ key: s.id, label: s.item, full: s.item, value: s.days, mark: s.wait, tone: s.short ? 'bad' : 'plain' })),
      rows: stock.map((s) => ({ id: s.id, group: s.id, name: s.item, more: `${s.id}, ${s.branch}`, when: s.days === Infinity ? 'Not used' : count(s.days, 'day'), whenAt: s.days, state: s.ordered ? 'On order' : s.short ? `Order ${s.order}` : 'Enough', tone: s.ordered ? 'plain' : s.short ? 'bad' : 'good', value: String(s.left), n: s.left, facts: [['In stock', String(s.left)], ['Used a day', String(s.perDay)], ['Supplier takes', count(s.wait, 'day')], ['Branch', s.branch]], act: s.ordered || !s.order ? undefined : { kind: 'order', label: `Order ${s.order}`, done: `${s.order} ordered: ${s.item}` } })),
    },
  ];
  const asks = late.filter((i) => !did[i.id]);
  const needs: WorkNeed[] = [
    { name: 'Approve', items: approvals.map((a) => ({ id: a.id, title: a.what, more: `${a.from}, ${formatCurrency(a.amount)}`, act: { kind: 'approve', label: 'Approve', done: `Approved: ${a.what}` }, no: { kind: 'refuse', label: 'Say no', done: `Sent back: ${a.what}` } })) },
    { name: 'Send out', view: 'orders', items: [...overdue, ...dueNow].map((o) => ({ id: o.id, title: o.customer, more: `${o.items}, ${o.promised < today ? `${count(between(o.promised, today), 'day')} late` : 'today'}`, act: { kind: 'send', label: 'Sent', done: `${o.id} to ${o.customer} is sent` } })) },
    { name: 'Order stock', view: 'stock', items: low.map((s) => ({ id: s.id, title: s.item, more: `Lasts ${count(s.days, 'day')}, new stock takes ${s.wait}`, act: { kind: 'order', label: `Order ${s.order}`, done: `${s.order} ordered: ${s.item}` } })) },
    { name: 'Ask for money', view: 'unpaid', items: asks.map((i) => ({ id: i.id, title: i.customer, more: `${formatCurrency(i.left)}, ${count(i.late, 'day')} late`, act: { kind: 'remind', label: 'Remind', done: `Reminder sent to ${i.customer}` } })) },
  ];

  return (
    <WorkScreen
      title={say(today, { weekday: 'long', day: 'numeric', month: 'long' })} views={views} needs={needs} file={today}
      onAct={(kind, id) => { setDid((d) => ({ ...d, [id]: kind as Act })); onAct?.(kind as Act, id); }}
      tools={<>
        {branches.length > 1 && (
          <Select value={branch} onValueChange={setBranch}>
            <SelectTrigger aria-label="Branch" className="h-8 w-auto gap-1.5 border-transparent bg-transparent px-2 text-[13px] font-medium shadow-none hover:bg-secondary"><SelectValue /></SelectTrigger>
            <SelectContent><SelectItem value="all">All branches</SelectItem>{branches.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}</SelectContent>
          </Select>
        )}
        <Segmented value={period} onValueChange={setPeriod} options={[{ value: 'week', label: '7 days' }, { value: 'month', label: 'Month' }, { value: 'last', label: 'Last month' }, { value: 'quarter', label: '13 weeks' }]} className="max-w-full overflow-x-auto" />
      </>}
    />
  );
}

'use client';

import * as React from 'react';
import { dayGap as between, dayPlus as plus, formatCurrency, formatDay as say, plural as count } from '@/components/ui/format';
import { WorkScreen, type WorkNeed, type WorkView } from '@/components/ui/work-screen';
import { cn } from '@/lib/utils';

// Every date is yyyy-mm-dd, every amount is in rupees.
/** A bill you sent. `slow` is how many days after the due date this customer usually pays. */
export interface Invoice { id: string; customer: string; day: string; due: string; amount: number; paid: number; slow?: number }
/** A bill you have to pay. */
export interface Bill { id: string; supplier: string; what: string; due: string; amount: number; paid: number }
/** The same payment every month: salaries, rent, a loan. */
export interface Regular { id: string; what: string; dayOfMonth: number; amount: number }
/** A line on the bank statement that belongs to no bill yet. Money out is below zero. `fits` is the bill it looks like. */
export interface Line { id: string; day: string; text: string; amount: number; fits?: string }
/** GST for one month (yyyy-mm): what you charged, and what you paid and can take off. */
export interface Gst { month: string; charged: number; credit: number; due: string; filed?: boolean }
export interface Accounts { bank: number; invoices: Invoice[]; bills: Bill[]; regular: Regular[]; lines: Line[]; gst: Gst[] }
export type Act = 'pay' | 'remind' | 'match' | 'file';

const short = (n: number) => `${n < 0 ? '−\u2060' : ''}${formatCurrency(Math.abs(n), { compact: true })}`;
const full = (n: number) => `${n < 0 ? '−\u2060' : ''}${formatCurrency(Math.abs(n))}`;
const WEEKS = 8;

export interface Move { id: string; day: string; what: string; more: string; amount: number }
/** Everything that will move the bank balance until `end`. Customers pay when they usually do; what is already later than that is counted a week from now. */
export function moves(a: Pick<Accounts, 'invoices' | 'bills' | 'regular' | 'gst'>, today: string, end: string): Move[] {
  const all: Move[] = [];
  for (const i of a.invoices) if (i.amount > i.paid) { const on = plus(i.due, i.slow ?? 0); all.push({ id: i.id, day: on > today ? on : plus(today, 7), what: i.customer, more: `${i.id}, due ${say(i.due)}`, amount: i.amount - i.paid }); }
  for (const b of a.bills) if (b.amount > b.paid) all.push({ id: b.id, day: b.due > today ? b.due : today, what: b.supplier, more: b.what, amount: b.paid - b.amount });
  for (const g of a.gst) if (!g.filed && g.charged > g.credit) all.push({ id: `GST-${g.month}`, day: g.due > today ? g.due : today, what: 'GST', more: say(`${g.month}-01`, { month: 'long', year: 'numeric' }), amount: g.credit - g.charged });
  for (const r of a.regular) for (let first = `${today.slice(0, 8)}01`; first <= end; first = `${plus(first, 31).slice(0, 8)}01`) {
    const last = Number(plus(`${plus(first, 31).slice(0, 8)}01`, -1).slice(8)), day = plus(first, Math.min(r.dayOfMonth, last) - 1); // the 31st is the 30th in a short month
    if (day > today) all.push({ id: `${r.id}-${day}`, day, what: r.what, more: 'Every month', amount: -r.amount });
  }
  return all.filter((m) => m.day <= end).sort((x, y) => (x.day < y.day ? -1 : x.day > y.day ? 1 : 0));
}
/** The balance at the end of each day from today, and its lowest day. */
export function forecast(bank: number, list: readonly Move[], today: string, days: number) {
  let now = bank;
  const line = Array.from({ length: days }, (_, i) => { const day = plus(today, i); now += list.reduce((a, m) => a + (m.day === day ? m.amount : 0), 0); return { day, balance: now }; });
  return { line, low: line.reduce((a, d) => (d.balance < a.balance ? d : a)) };
}

// Demo data: a furniture maker at the end of December. Swap it for your own books.
const TODAY = '2026-12-24';
const DEMO: Accounts = (() => {
  const day = (n: number) => plus(TODAY, n);
  const owed = [['Cedar Hotels', -48, -18, 312_000, 20], ['Orbit Labs', -30, 0, 1_190_000, 6], ['Harbour House', -52, -37, 186_000, 30], ['Lotus School', -22, 8, 640_000, 5], ['Mint Cafe', -12, 3, 99_000, 0], ['Summit Coworking', -16, 14, 890_000, 8], ['Peak Dental', -36, -6, 142_000, 12], ['Delta Gym', -9, 21, 265_000, 4], ['Fernway Homes', -5, 25, 1_120_000, 9], ['Mango Books', -70, -40, 78_000, 45], ['Kite Studio', -3, 27, 340_000, 2], ['Blue Door Rentals', -20, 10, 495_000, 11], ['Pearl Salon', -28, -13, 84_000, 9], ['Sage Clinic', -1, 29, 560_000, 6]] as const;
  const bills = [['Timber Yard', 'Teak and ply', -2, 612_000], ['Foam Works', 'Foam and fabric', 1, 410_000], ['Metal Mart', 'Steel legs', 5, 372_800], ['City Power', 'Electricity', 6, 118_400], ['Swift Trucks', 'Deliveries, December', 9, 236_000], ['Slide Works', 'Drawer slides', 13, 185_500], ['Veneer House', 'Walnut veneer', 19, 266_000], ['City Media', 'Mall hoarding', 24, 240_000], ['Timber Yard', 'Teak and ply', 45, 320_000]] as const;
  const months = [['2026-07', 612, 401], ['2026-08', 655, 480], ['2026-09', 580, 390], ['2026-10', 742, 455], ['2026-11', 690, 512], ['2026-12', 806, 468]] as const;
  return {
    bank: 2_860_000,
    invoices: owed.map(([customer, on, due, amount, slow], i) => ({ id: `INV-${2790 + i}`, customer, day: day(on), due: day(due), amount, paid: i === 4 ? 40_000 : 0, slow })),
    bills: bills.map(([supplier, what, due, amount], i) => ({ id: `B-${931 + i}`, supplier, what, due: day(due), amount, paid: 0 })),
    regular: [{ id: 'SAL', what: 'Salaries', dayOfMonth: 31, amount: 1_480_000 }, { id: 'RENT', what: 'Rent, three branches', dayOfMonth: 5, amount: 385_000 }, { id: 'LOAN', what: 'Machine loan', dayOfMonth: 10, amount: 164_000 }],
    gst: months.map(([month, a, b], i) => ({ month, charged: a * 1000, credit: b * 1000, due: `${plus(`${month}-01`, 31).slice(0, 8)}20`, filed: i < 5 })),
    lines: [{ id: 'BNK-71', day: day(0), text: 'NEFT ORBIT LABS PVT LTD', amount: 1_190_000, fits: 'INV-2791' }, { id: 'BNK-70', day: day(-1), text: 'UPI 9822XXXX10', amount: 12_500 }, { id: 'BNK-69', day: day(-1), text: 'NEFT PEARL SALON', amount: 84_000, fits: 'INV-2802' }, { id: 'BNK-68', day: day(-2), text: 'BANK CHARGES DEC', amount: -1_770 }, { id: 'BNK-67', day: day(-3), text: 'ACH CITY POWER', amount: -118_400, fits: 'B-934' }, { id: 'BNK-66', day: day(-6), text: 'CHQ 004417', amount: -46_000 }],
  };
})();

/** The bank balance for the next eight weeks. Below the safe line it turns red; the lowest day is named. */
function Balance({ line, low, safe, weeks, picked, onPick }: { line: { day: string; balance: number }[]; low: { day: string; balance: number }; safe: number; weeks: { key: string; full: string; into: number; out: number; end: number }[]; picked?: string; onPick: (key?: string) => void }) {
  const id = React.useId();
  const [over, setOver] = React.useState<string>();
  const lit = over ?? picked;
  const max = Math.max(safe, ...line.map((d) => d.balance)) * 1.12, min = Math.min(0, low.balance - (Math.max(safe, ...line.map((d) => d.balance)) - low.balance) * 0.18), y = (n: number) => ((max - n) / (max - min)) * 100, x = (i: number) => (i / line.length) * 100;
  // money moves once a day, so the line goes in steps
  const path = line.map((d, i) => `${i ? 'L' : 'M'}${x(i)} ${y(d.balance)}L${x(i + 1)} ${y(d.balance)}`).join(''), at = line.indexOf(low);
  const area = (under: boolean) => line.map((d, i) => (d.balance < safe === under ? `M${x(i)} ${y(d.balance)}H${x(i + 1)}V${y(0)}H${x(i)}Z` : '')).join('');
  return (
    <div className="text-xs text-muted-foreground tabular-nums">
      <div className="relative h-72">
        <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" className="absolute inset-0 size-full rtl:-scale-x-100 [&_path]:[vector-effect:non-scaling-stroke]">
          <clipPath id={`${id}-a`}><rect width="100" height={y(safe)} /></clipPath><clipPath id={`${id}-b`}><rect y={y(safe)} width="100" height={100 - y(safe)} /></clipPath>
          <path d={area(false)} className="fill-primary/10" /><path d={area(true)} className="fill-destructive/10" />
          {(['a', 'b'] as const).map((k) => <g key={k} clipPath={`url(#${id}-${k})`} className={k === 'a' ? 'text-primary' : 'text-destructive'}><path d={path} stroke="currentColor" strokeWidth={2.5} strokeLinejoin="round" /></g>)}
          <path d={`M0 ${y(0)}H100`} className="stroke-border" />
          <path d={`M0 ${y(safe)}H100`} className="stroke-muted-foreground/70" strokeDasharray="4 4" />
        </svg>
        <span className="absolute end-0 -translate-y-full bg-background/80 pb-0.5" style={{ top: `${y(safe)}%` }}>Keep at least {short(safe)}</span>
        <div role="group" aria-label="Bank balance, week by week. Pick a week to see what moves it." className="absolute inset-0 flex" onPointerLeave={() => setOver(undefined)}>
          {weeks.map((w, i) => (
            <button key={w.key} type="button" aria-pressed={picked === w.key} aria-label={`${w.full}: ${short(w.into)} in, ${short(w.out)} out, ${short(w.end)} at the end`} onClick={() => onPick(picked === w.key ? undefined : w.key)} onPointerEnter={() => setOver(w.key)} onFocus={() => setOver(w.key)} onBlur={() => setOver(undefined)}
              className={cn('relative min-w-0 flex-1 rounded-md outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring', lit === w.key && 'bg-foreground/5')}>
              {lit === w.key && <span className={cn('pointer-events-none absolute top-2 z-10 grid gap-0.5 whitespace-nowrap rounded-lg bg-foreground px-3 py-2 text-start text-background shadow-lg', i < weeks.length / 2 ? 'start-2' : 'end-2')}><b className="font-semibold">{w.full}</b><span>{short(w.into)} in</span><span>{short(w.out)} out</span><span className="opacity-75">{short(w.end)} at the end</span></span>}
            </button>
          ))}
        </div>
        <span aria-hidden className="pointer-events-none absolute" style={{ insetInlineStart: `${x(at + 0.5)}%`, top: `${y(low.balance)}%` }}>
          <span className={cn('absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full ring-[3px] ring-background rtl:translate-x-1/2', low.balance < safe ? 'bg-destructive' : 'bg-primary')} />
          <span className={cn('absolute top-2.5 whitespace-nowrap text-sm font-semibold text-foreground', at > line.length * 0.7 ? 'end-0' : 'start-0')}>{short(low.balance)}</span>
        </span>
      </div>
      <div aria-hidden className="mt-2 flex border-t pt-2">{weeks.map((w, i) => <span key={w.key} className={cn('min-w-0 flex-1 whitespace-nowrap', lit === w.key && 'font-medium text-foreground', i % 2 && '@max-xl/page:invisible')}>{i ? say(w.key) : 'Today'}</span>)}</div>
    </div>
  );
}

/**
 * The first screen for whoever keeps the books. Wants the bank balance, bills both ways, the regular payments, GST and unmatched bank lines, and works out the lowest day ahead.
 * `onAct` is called when a bill is paid, a customer reminded, a bank line matched or GST filed; give back new `accounts` when it is saved.
 */
export default function AccountsOverview({ accounts = DEMO, today = TODAY, safe = 1_000_000, onAct }: { accounts?: Accounts; today?: string; /** The balance you do not want to go below. */ safe?: number; onAct?: (act: Act, id: string) => void }) {
  const [did, setDid] = React.useState<Record<string, Act>>({});
  React.useEffect(() => setDid((d) => Object.fromEntries(Object.entries(d).filter(([, a]) => a === 'remind'))), [accounts]); // new data shows the rest by itself

  const matched = new Set(accounts.lines.filter((l) => did[l.id] === 'match').map((l) => l.fits)); // a matched line settles its bill; the money has already moved
  const invoices = accounts.invoices.filter((i) => i.amount > i.paid && !matched.has(i.id)), bills = accounts.bills.filter((b) => b.amount > b.paid && did[b.id] !== 'pay' && !matched.has(b.id));
  const gst = accounts.gst.map((g) => (did[`GST-${g.month}`] === 'file' ? { ...g, filed: true } : g));
  const spent = accounts.bills.filter((b) => did[b.id] === 'pay').reduce((a, b) => a + b.amount - b.paid, 0) + accounts.gst.filter((g) => did[`GST-${g.month}`] === 'file').reduce((a, g) => a + Math.max(0, g.charged - g.credit), 0);
  const bank = accounts.bank - spent, lines = accounts.lines.filter((l) => did[l.id] !== 'match');

  // a bill the bank already shows is not going to move the balance again
  const settled = new Set(accounts.lines.map((l) => l.fits)), end = plus(today, WEEKS * 7 - 1);
  const list = moves({ invoices: invoices.filter((i) => !settled.has(i.id)), bills: bills.filter((b) => !settled.has(b.id)), regular: accounts.regular, gst }, today, end), { line, low } = forecast(bank, list, today, WEEKS * 7);
  const weekOf = (day: string) => plus(today, Math.floor(between(today, day) / 7) * 7);
  const weeks = Array.from({ length: WEEKS }, (_, i) => { const key = plus(today, i * 7), mine = list.filter((m) => weekOf(m.day) === key); return { key, full: `${say(key)} to ${say(plus(key, 6))}`, into: mine.reduce((a, m) => a + Math.max(0, m.amount), 0), out: mine.reduce((a, m) => a + Math.max(0, -m.amount), 0), end: line[i * 7 + 6]!.balance }; });

  const owed = invoices.map((i) => ({ ...i, left: i.amount - i.paid, late: between(i.due, today) })), late = owed.filter((i) => i.late > 0).sort((a, b) => b.left - a.left), total = (xs: readonly { left: number }[]) => xs.reduce((a, x) => a + x.left, 0);
  const pay = bills.map((b) => ({ ...b, left: b.amount - b.paid, in: between(today, b.due) })).sort((a, b) => a.in - b.in), overdue = pay.filter((b) => b.in < 0), soon = pay.filter((b) => b.in <= 3 && !settled.has(b.id));
  const ages = [['Not due yet', 0], ['1 to 15 days late', 15], ['16 to 30 days late', 30], ['31 to 60 days late', 60], ['Over 60 days late', Infinity]] as const, ageOf = (n: number) => ages.find(([, to]) => n <= to)![0];
  const spans = [['Late', -1], ['This week', 6], ['Next week', 13], ['In 2 weeks', 20], ['Later', Infinity]] as const, spanOf = (n: number) => spans.find(([, to]) => n <= to)![0];
  const taxOf = (g: Gst) => g.charged - g.credit, openTax = gst.filter((g) => !g.filed), tax = openTax.reduce((a, g) => a + taxOf(g), 0), month = (g: Gst, o: 'long' | 'short' = 'long') => say(`${g.month}-01`, { month: o });
  const names = new Map([...accounts.invoices.map((i) => [i.id, i.customer] as const), ...accounts.bills.map((b) => [b.id, b.supplier] as const)]), sure = lines.filter((l) => l.fits);
  const status = (n: number) => (n > 0 ? `${count(n, 'day')} late` : n ? `In ${count(-n, 'day')}` : 'Due today');

  const views: WorkView[] = [
    {
      id: 'bank', label: 'In the bank', list: 'What moves it', value: short(bank), note: `Lowest ${say(low.day)}, ${short(low.balance)}`, tone: low.balance < safe ? 'bad' : 'good', money: true, heads: ['Who', 'When', 'Direction', 'Amount'], none: 'Nothing will move the balance.',
      says: low.balance < safe ? `The bank falls to ${short(low.balance)} on ${say(low.day)}, ${short(safe - low.balance)} under what you want to keep.` : `The bank stays above ${short(safe)} for the next eight weeks.`,
      columns: weeks.map((w) => ({ key: w.key, label: say(w.key), full: w.full, value: w.into - w.out })), chart: (at) => <Balance line={line} low={low} safe={safe} weeks={weeks} {...at} />,
      rows: list.map((m) => ({ id: m.id, group: weekOf(m.day), name: m.what, more: m.more, when: say(m.day), whenAt: Date.parse(m.day), state: m.amount > 0 ? 'Coming in' : 'Going out', tone: m.amount > 0 ? 'good' : 'plain', value: full(m.amount), n: m.amount, facts: [['Expected', say(m.day)], ['Details', m.more], ['Balance after', full(line[between(today, m.day)]!.balance)]] })),
    },
    {
      id: 'collect', label: 'To collect', value: short(total(owed)), note: late.length ? `${short(total(late))} is late` : 'Nothing late', tone: late.length ? 'bad' : 'good', money: true, heads: ['Customer', 'Due', 'Status', 'Left to pay'], none: 'Every bill is paid.',
      says: late.length ? `${count(late.length, 'customer')} ${late.length === 1 ? 'is' : 'are'} late. ${late[0]!.customer} owes the most, ${short(late[0]!.left)}.` : 'No customer is late.',
      columns: owed.length ? ages.map(([key], i) => ({ key, label: key, full: key, value: total(owed.filter((x) => ageOf(x.late) === key)), tone: i ? 'bad' : 'plain' })) : [],
      rows: owed.map((i) => ({ id: i.id, group: ageOf(i.late), name: i.customer, more: `${i.id}, ${i.slow ? `usually ${count(i.slow, 'day')} late` : 'usually on time'}`, when: say(i.due), whenAt: Date.parse(i.due), state: did[i.id] ? 'Reminded today' : status(i.late), tone: !did[i.id] && i.late > 0 ? 'bad' : 'plain', value: formatCurrency(i.left), n: i.left, facts: [['Billed', say(i.day)], ['Due', say(i.due)], ['Bill', formatCurrency(i.amount)], ['Paid', formatCurrency(i.paid)]], act: did[i.id] ? undefined : { kind: 'remind', label: 'Send a reminder', done: `Reminder sent to ${i.customer}` } })),
    },
    {
      id: 'pay', label: 'To pay', value: short(total(pay)), note: overdue.length ? `${short(total(overdue))} is late` : 'Nothing late', tone: overdue.length ? 'bad' : 'good', money: true, heads: ['Supplier', 'Due', 'Status', 'Left to pay'], none: 'You have paid every bill.',
      says: pay.length ? `${short(total(pay.filter((b) => b.in <= 6)))} has to go out by ${say(plus(today, 6), { weekday: 'long' })}, and the bank has ${short(bank)}.` : 'You have paid every bill.',
      columns: pay.length ? spans.map(([key], i) => ({ key, label: key, full: key, value: total(pay.filter((b) => spanOf(b.in) === key)), tone: i ? 'plain' : 'bad' })) : [],
      rows: pay.map((b) => ({ id: b.id, group: spanOf(b.in), name: b.supplier, more: `${b.id}, ${b.what}`, when: say(b.due), whenAt: Date.parse(b.due), state: settled.has(b.id) ? 'Paid, match it' : status(-b.in), tone: settled.has(b.id) ? 'plain' : b.in < 0 ? 'bad' : b.in <= 3 ? 'warn' : 'plain', value: formatCurrency(b.left), n: b.left, facts: [['For', b.what], ['Due', say(b.due)], ['Bill', formatCurrency(b.amount)]], act: settled.has(b.id) ? undefined : { kind: 'pay', label: 'Mark as paid', done: `${b.supplier} is paid` } })),
    },
    {
      id: 'gst', label: 'GST to pay', value: short(Math.max(0, tax)), note: openTax[0] ? `Due ${say(openTax[0].due)}` : 'All filed', tone: openTax[0] && openTax[0].due < today ? 'bad' : openTax[0] ? 'plain' : 'good', money: true, down: true, heads: ['Month', 'Due', 'Status', 'To pay'], none: 'No GST yet.',
      says: openTax[0] ? `You charged ${short(openTax[0].charged)} in ${month(openTax[0])} and can take off ${short(openTax[0].credit)}.` : 'Every month is filed.',
      columns: gst.map((g) => ({ key: g.month, label: month(g, 'short'), full: say(`${g.month}-01`, { month: 'long', year: 'numeric' }), value: Math.max(0, taxOf(g)) })),
      rows: gst.map((g) => ({ id: `GST-${g.month}`, group: g.month, name: say(`${g.month}-01`, { month: 'long', year: 'numeric' }), more: `${short(g.charged)} charged, ${short(g.credit)} off`, when: say(g.due), whenAt: Date.parse(g.due), state: g.filed ? 'Filed' : g.due < today ? 'Late' : `In ${count(between(today, g.due), 'day')}`, tone: g.filed ? 'good' : g.due < today ? 'bad' : 'plain', value: full(taxOf(g)), n: taxOf(g), facts: [['GST you charged', formatCurrency(g.charged)], ['GST you paid', formatCurrency(g.credit)], ['Due', say(g.due)]], act: g.filed ? undefined : { kind: 'file', label: 'Mark as filed and paid', done: `GST for ${month(g)} is filed` } })),
    },
    {
      id: 'match', label: 'To match', value: String(lines.length), note: sure.length ? `${sure.length} look clear` : lines.length ? 'None look clear' : 'All matched', tone: lines.length ? 'plain' : 'good', money: true, down: true, heads: ['On the statement', 'Day', 'Looks like', 'Amount'], none: 'Every line on the statement has its bill.',
      says: lines.length ? `${count(lines.length, 'line')} on the bank statement ${lines.length === 1 ? 'has' : 'have'} no bill yet. ${sure.length ? `${count(sure.length, 'fits', 'fit')} one exactly.` : 'None fits one exactly.'}` : 'Every line on the statement has its bill.',
      columns: lines.length ? [['in', 'Money in', lines.filter((l) => l.amount > 0)] as const, ['out', 'Money out', lines.filter((l) => l.amount < 0)] as const].map(([key, label, xs]) => ({ key, label, full: label, value: xs.reduce((a, l) => a + Math.abs(l.amount), 0) })) : [],
      rows: lines.map((l) => ({ id: l.id, group: l.amount > 0 ? 'in' : 'out', name: l.text, more: l.id, when: say(l.day), whenAt: Date.parse(l.day), state: l.fits ? `${l.fits}, ${names.get(l.fits) ?? ''}` : 'Nothing fits', tone: l.fits ? 'good' : 'warn', value: full(l.amount), n: l.amount, facts: [['Day', say(l.day)], ['Looks like', l.fits ? `${l.fits}, ${names.get(l.fits) ?? ''}` : 'Nothing']], act: l.fits ? { kind: 'match', label: `Match with ${l.fits}`, done: `${l.id} matched with ${l.fits}` } : undefined })),
    },
  ];
  const needs: WorkNeed[] = [
    { name: 'Pay', view: 'pay', items: soon.map((b) => ({ id: b.id, title: b.supplier, more: `${formatCurrency(b.left)}, ${status(-b.in).toLowerCase()}`, act: { kind: 'pay', label: 'Paid', done: `${b.supplier} is paid` } })) },
    { name: 'Match with the bank', view: 'match', items: sure.map((l) => ({ id: l.id, title: names.get(l.fits!) ?? l.text, more: `${full(l.amount)}, ${l.fits}`, act: { kind: 'match', label: 'Match', done: `${l.id} matched with ${l.fits}` } })) },
    { name: 'Ask for money', view: 'collect', items: late.filter((i) => !did[i.id] && !settled.has(i.id)).map((i) => ({ id: i.id, title: i.customer, more: `${formatCurrency(i.left)}, ${count(i.late, 'day')} late`, act: { kind: 'remind', label: 'Remind', done: `Reminder sent to ${i.customer}` } })) },
    { name: 'File GST', view: 'gst', items: openTax.filter((g) => between(today, g.due) <= 10).map((g) => ({ id: `GST-${g.month}`, title: month(g), more: `${formatCurrency(taxOf(g))}, due ${say(g.due)}`, act: { kind: 'file', label: 'Filed', done: `GST for ${month(g)} is filed` } })) },
  ];

  return <WorkScreen title={say(today, { weekday: 'long', day: 'numeric', month: 'long' })} views={views} needs={needs} file={today} onAct={(kind, id) => { setDid((d) => ({ ...d, [id]: kind as Act })); onAct?.(kind as Act, id); }} />;
}

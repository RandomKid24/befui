'use client';

import * as React from 'react';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { dayGap, dayPlus, formatCurrency, formatDay, plural } from '@/components/ui/format';
import { HorizonShell, onBar, type HorizonItem } from '@/components/ui/horizon-shell';
import { AlertIcon, ArrowDownLeftIcon, ArrowUpRightIcon, CalendarDaysIcon, CheckIcon, ChevronLeftIcon, ChevronRightIcon, ClockIcon, HomeIcon, ListIcon, WalletIcon } from '@/components/ui/icons';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { Toaster } from '@/components/ui/toast';
import { cn } from '@/lib/utils';

/** Money that has not moved yet. `amount` is above zero when it comes in. A `fixed` payment cannot wait, such as salaries and tax. */
export interface Move { id: string; who: string; what: string; day: string; amount: number; fixed?: boolean }
export interface CashAheadData { name: string; user: string; today: string; /** What the bank held at the end of each past day. The last one is now. */ past: readonly number[]; moves: readonly Move[]; /** You do not want to go below this. */ keep: number }
/** Days a payment waits, by id. */
export type Shifts = Readonly<Record<string, number>>;
export type CashAheadAct = { kind: 'shift'; move: string; days: number };

export const AHEAD = 42;
/** What the bank holds at the end of each day from today on. Money that is late, or due today, is counted tomorrow. */
export function ahead(data: Pick<CashAheadData, 'today' | 'past' | 'moves'>, shifts: Shifts = {}, days = AHEAD): number[] {
  const change = new Array<number>(days + 1).fill(0);
  for (const m of data.moves) { const at = Math.max(1, dayGap(data.today, m.day) + (shifts[m.id] ?? 0)); if (at <= days) change[at]! += m.amount; }
  let now = data.past.at(-1) ?? 0;
  return change.map((c) => (now += c));
}
/** The smallest wait that keeps the bank above `keep`: one payment, one to four weeks. */
export function fix(data: CashAheadData, shifts: Shifts = {}): { move: Move; days: number } | undefined {
  const low = ahead(data, shifts), at = low.findIndex((v) => v < data.keep);
  if (at < 0) return;
  const can = data.moves.filter((m) => m.amount < 0 && !m.fixed && !shifts[m.id] && Math.max(1, dayGap(data.today, m.day)) <= at).sort((a, b) => b.amount - a.amount);
  for (const days of [7, 14, 21, 28]) for (const move of can) if (Math.min(...ahead(data, { ...shifts, [move.id]: days })) >= data.keep) return { move, days };
}

const money = (n: number) => formatCurrency(n, { decimals: 0 }), brief = (n: number) => formatCurrency(Math.round(n), { compact: true }), sum = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0), weeks = (days: number) => plural(days / 7, 'week');

/** What the bank will hold in the next six weeks. Move along the line to any day, let a payment wait a week, and the line shows at once whether that is enough. */
export default function CashAhead({ data: given, page = 'home', onNavigate, shifts: outside, onShifts, onAct, className = 'h-[max(40rem,min(60rem,100dvh-2.5rem))] rounded-[2rem]' }: {
  data?: CashAheadData;
  page?: string;
  onNavigate?: (page: string) => void;
  /** Payments that wait, in days. Save them to keep the plan. */
  shifts?: Shifts;
  onShifts?: (next: Shifts) => void;
  onAct?: (act: CashAheadAct) => void;
  className?: string;
}) {
  const [demo] = React.useState(() => given ?? demoData(new Date().toISOString().slice(0, 10))), data = given ?? demo, { today, keep } = data, past = data.past.length ? data.past : [0];
  const [at, setAt] = React.useState(page), [own, setOwn] = React.useState<Shifts>({}), shifts = outside ?? own, [picked, setPicked] = React.useState(0), [peek, setPeek] = React.useState<number>();
  const line = ahead(data, shifts), before = ahead(data), back = past.length - 1, all = back + AHEAD, day = peek ?? picked, date = dayPlus(today, day);
  const value = day < 0 ? past[back + day]! : line[day]!, low = Math.min(...line), lowAt = line.indexOf(low), short = low < keep, first = line.findIndex((v) => v < keep), help = short ? fix(data, shifts) : undefined, waiting = data.moves.filter((m) => shifts[m.id]);
  const set = (id: string, days: number) => { const next = Object.fromEntries(Object.entries({ ...shifts, [id]: days }).filter(([, d]) => d > 0)); setOwn(next); onShifts?.(next); onAct?.({ kind: 'shift', move: id, days: Math.max(0, days) }); };
  const go = (id: string) => { setAt(id); onNavigate?.(id); };

  const top = Math.max(1, keep, ...past, ...line, ...before) * 1.06, floor = Math.min(0, low, ...before), y = (v: number) => 100 - ((v - floor) / (top - floor)) * 100;
  const path = (vs: readonly number[], from: number) => vs.map((v, i) => `${i ? 'L' : 'M'}${((from + i) / all) * 1000} ${y(v)}`).join('');
  const moves = data.moves.map((m) => { const on = dayPlus(m.day, shifts[m.id] ?? 0); return { ...m, on, n: Math.max(1, dayGap(today, on)), late: m.day < today }; }).sort((a, b) => a.n - b.n || b.amount - a.amount);
  const here = moves.filter((m) => m.n === day), coming = moves.filter((m) => m.amount > 0), going = moves.filter((m) => m.amount < 0), late = moves.filter((m) => m.late);
  const total = (ms: typeof moves) => `${plural(ms.length, 'payment')}, ${brief(Math.abs(sum(ms.map((m) => m.amount))))}`;
  const nav: readonly HorizonItem[] = [{ id: 'home', label: 'Home', icon: <HomeIcon /> }, { id: 'moves', label: 'Payments', icon: <WalletIcon />, pages: [{ id: 'all', label: 'All payments', icon: <ListIcon />, about: `${moves.length} in the next weeks` }, { id: 'in', label: 'Money in', icon: <ArrowDownLeftIcon />, about: total(coming) }, { id: 'out', label: 'Money out', icon: <ArrowUpRightIcon />, about: total(going) }, { id: 'late', label: 'Late', icon: <ClockIcon />, about: late.length ? total(late) : 'Nothing is late' }] }, { id: 'weeks', label: 'Weeks', icon: <CalendarDaysIcon /> }];

  const week = Array.from({ length: AHEAD / 7 }, (_, w) => { const its = moves.filter((m) => m.n > w * 7 && m.n <= (w + 1) * 7); return { from: dayPlus(today, w * 7 + 1), in: sum(its.filter((m) => m.amount > 0).map((m) => m.amount)), out: -sum(its.filter((m) => m.amount < 0).map((m) => m.amount)), end: line[(w + 1) * 7]!, low: Math.min(...line.slice(w * 7 + 1, (w + 1) * 7 + 1)) }; }), most = Math.max(1, ...week.flatMap((w) => [w.in, w.out]));
  const weekLabel = (w: number) => (w === 0 ? 'Next 7 days' : `From ${formatDay(week[w]!.from)}`);

  const rows = (list: typeof moves) => (
    <ul>{list.map((m) => { const wait = shifts[m.id] ?? 0; return (
      <li key={m.id} className="flex items-center gap-3 border-t py-3 first:border-0">
        <span aria-hidden className={cn('hidden size-10 shrink-0 place-items-center rounded-full @md/page:grid', m.amount > 0 ? 'bg-success/12 text-success' : 'bg-secondary text-foreground')}>{m.amount > 0 ? <ArrowDownLeftIcon className="size-4" /> : <ArrowUpRightIcon className="size-4" />}</span>
        <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium">{m.who}</span><span className="block truncate text-xs text-muted-foreground">{m.what}</span></span>
        <span className="flex shrink-0 items-center gap-1 text-xs">
          {m.amount < 0 && !m.fixed && <button type="button" aria-label={`Pay ${m.who} a week sooner`} disabled={!wait} onClick={() => set(m.id, wait - 7)} className="grid size-8 place-items-center rounded-full outline-none transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring disabled:hidden @md/page:disabled:grid @md/page:disabled:invisible rtl:rotate-180"><ChevronLeftIcon className="size-4" /></button>}
          <span className={cn('w-16 text-center', wait ? 'font-semibold text-primary' : m.late ? 'font-medium text-destructive' : 'text-muted-foreground')}>{m.late && !wait ? `${plural(dayGap(m.day, today), 'day')} late` : formatDay(m.on)}</span>
          {m.amount < 0 && !m.fixed && <button type="button" aria-label={`Pay ${m.who} a week later`} disabled={wait >= 28} onClick={() => set(m.id, wait + 7)} className="grid size-8 place-items-center rounded-full outline-none transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring disabled:hidden @md/page:disabled:grid @md/page:disabled:invisible rtl:rotate-180"><ChevronRightIcon className="size-4" /></button>}
        </span>
        <span className={cn('w-20 shrink-0 text-end text-sm font-semibold tabular-nums @xl/page:w-28', m.amount > 0 && 'text-success')}>{m.amount > 0 ? '+' : '−'}<span className="@xl/page:hidden">{brief(Math.abs(m.amount))}</span><span className="hidden @xl/page:inline">{money(Math.abs(m.amount))}</span></span>
      </li>
    ); })}{!list.length && <li className="rounded-2xl bg-secondary px-4 py-8 text-center text-[13px] text-muted-foreground">Nothing here.</li>}</ul>
  );
  const bars = (big = false) => (
    <ol className={cn('grid', big ? 'gap-1' : 'gap-0.5')}>{week.map((w, i) => (
      <li key={w.from} className={cn('grid grid-cols-[6.5rem_minmax(0,1fr)_5rem] items-center gap-3 rounded-xl', big ? 'py-3' : 'py-2')}>
        <span className="text-xs text-muted-foreground">{weekLabel(i)}</span>
        <span role="img" aria-label={`${brief(w.in)} in, ${brief(w.out)} out`} className="grid gap-1">{([['in', w.in, 'bg-primary'], ['out', w.out, 'bg-foreground/25']] as const).map(([k, v, tone]) => <span key={k} className="flex items-center gap-2"><span className={cn('h-2 rounded-full transition-[width] duration-(--dur-medium) ease-out', tone)} style={{ width: `${(v / most) * (big ? 80 : 100)}%`, minWidth: v ? 4 : 0 }} />{big && <span className="text-xs tabular-nums text-muted-foreground">{brief(v)}</span>}</span>)}</span>
        <span className="text-end text-sm font-semibold leading-4 tabular-nums">{brief(w.end)}{w.low < keep && <span className="mt-0.5 block text-[11px] font-medium text-destructive">down to {brief(w.low)}</span>}</span>
      </li>
    ))}</ol>
  );
  const legend = <p className="flex gap-4 text-xs text-muted-foreground"><span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-primary" />In</span><span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-foreground/25" />Out</span></p>;

  const scene = (
    <section aria-label="Bank balance" className="relative flex h-[25rem] flex-col pt-20 @3xl/horizon:h-[27rem] @3xl/horizon:pt-24">
      <div className="px-6 @3xl/horizon:px-9"><p className="text-sm">{day === 0 ? 'In the bank now' : day < 0 ? `In the bank on ${formatDay(date)}` : `Expected on ${formatDay(date, { weekday: 'long', day: 'numeric', month: 'long' })}`}</p>
        <p className="mt-0.5 text-5xl font-semibold tracking-tight tabular-nums @3xl/horizon:text-6xl">{money(value)}</p>
        <p aria-live="polite" className="mt-2 min-h-5 truncate text-sm text-white/95">{day > 0 ? (here.length ? here.map((m) => `${m.who} ${m.amount > 0 ? '+' : '−'}${brief(Math.abs(m.amount))}`).join(', ') : 'Nothing moves that day') : short ? `Lowest on ${formatDay(dayPlus(today, lowAt))}: ${brief(low)}` : `Never under ${brief(keep)} in the next six weeks`}</p></div>
      <div className="relative mt-2 min-h-0 flex-1" onPointerMove={(e) => { if (e.pointerType !== 'mouse') return; const r = e.currentTarget.getBoundingClientRect(), x = (e.clientX - r.left) / r.width; setPeek(Math.round((getComputedStyle(e.currentTarget).direction === 'rtl' ? 1 - x : x) * all) - back); }} onPointerLeave={() => setPeek(undefined)}>
        <svg aria-hidden viewBox="0 0 1000 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible fill-none stroke-white [&_*]:[vector-effect:non-scaling-stroke] rtl:-scale-x-100">
          <path d={`${path([...past, ...line.slice(1)], 0)}V200H0Z`} className="fill-white/12 stroke-none" />
          {waiting.length > 0 && <path d={path(before, back)} className="stroke-white/45" strokeWidth="1.5" strokeDasharray="2 4" />}
          <path d={`M0 ${y(keep)}H1000`} className="stroke-white/60" strokeWidth="1" strokeDasharray="6 5" />
          <path d={path(past, 0)} strokeWidth="2.5" strokeLinejoin="round" /><path d={path(line, back)} strokeWidth="2.5" strokeDasharray="1 5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="absolute end-4 -translate-y-full pb-1 text-[11px] text-white" style={{ top: `${y(keep)}%` }}>Keep {brief(keep)}</span>
        {short && <span aria-hidden className="absolute -ms-1.5 -mt-1.5 size-3 rounded-full border-2 border-white bg-destructive" style={{ insetInlineStart: `${((back + lowAt) / all) * 100}%`, top: `${y(low)}%` }} />}
        <input type="range" min={-back} max={AHEAD} value={picked} onChange={(e) => setPicked(+e.target.value)} aria-label="Day" aria-valuetext={`${formatDay(date, { day: 'numeric', month: 'long' })}, ${money(value)}`} className="peer absolute inset-0 size-full cursor-ew-resize opacity-0 touch-pan-y" />
        <span aria-hidden className="pointer-events-none absolute inset-y-0 w-px bg-white/50 peer-focus-visible:w-0.5 peer-focus-visible:bg-white" style={{ insetInlineStart: `${((back + day) / all) * 100}%` }}><span className="absolute -ms-2 -mt-2 size-4 rounded-full border-[3px] border-(--sky) bg-white ring-2 ring-white" style={{ top: `${y(value)}%` }} /></span>
        {picked !== 0 && <button type="button" onClick={() => setPicked(0)} className="absolute bottom-12 start-6 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-[#0f2a63] outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-(--sky) @3xl/horizon:start-9">Back to today</button>}
      </div>
    </section>
  );

  const list = { all: moves, in: coming, out: going, late }[at];
  return (
    <>
      <HorizonShell className={className} scene={scene} nav={nav} value={at} onChange={go} figure={money(value)}
        brand={{ mark: <svg aria-hidden viewBox="0 0 24 24" className="size-7 shrink-0"><circle cx="12" cy="12" r="12" className="fill-white" /><path d="M0 14c4-4 8 3 12 0s8-3 12-1a12 12 0 0 1-24 1Z" className="fill-(--sky) opacity-60" /></svg>, name: data.name }}
        actions={<><ThemeToggle className={cn('size-10 rounded-full', onBar)} /><span className="rounded-full bg-background"><Avatar name={data.user} size="md" /></span></>}>
        {list ? <section aria-label="Payments"><h1 className="text-xl font-semibold tracking-tight">{{ all: 'All payments', in: 'Money in', out: 'Money out', late: 'Late' }[at]}</h1><p className="mb-3 mt-0.5 text-[13px] text-muted-foreground">{at === 'in' || at === 'late' ? total(list) : 'Use the arrows to let a payment wait. The line above follows.'}</p>{rows(list)}</section>
          : at === 'weeks' ? <section aria-label="Weeks"><div className="mb-3 flex flex-wrap items-end justify-between gap-3"><div><h1 className="text-xl font-semibold tracking-tight">Week by week</h1><p className="mt-0.5 text-[13px] text-muted-foreground">What comes in, what goes out, and what is left at the end.</p></div>{legend}</div>{bars(true)}</section>
          : <div className="grid grid-cols-1 gap-8">
              <section aria-label="Advice" className="flex flex-wrap items-center gap-x-4 gap-y-3">
                <span className={cn('grid size-11 shrink-0 place-items-center rounded-full', short ? 'bg-destructive/12 text-destructive' : 'bg-success/12 text-success')}>{short ? <AlertIcon className="size-5" /> : <CheckIcon className="size-5" />}</span>
                <div className="min-w-0 flex-1 basis-60"><h1 className="text-lg font-semibold tracking-tight">{short ? `On ${formatDay(dayPlus(today, first), { day: 'numeric', month: 'long' })} you fall under ${brief(keep)}` : waiting.length ? 'That is enough' : 'You have enough for six weeks'}</h1><p className="text-[13px] text-muted-foreground">{short ? (help ? `If ${help.move.who} can wait ${weeks(help.days)}, you stay above it.` : 'No single payment that waits is enough. Try moving two, or ask for money that is late.') : `The lowest day is ${formatDay(dayPlus(today, lowAt), { day: 'numeric', month: 'long' })}, with ${brief(low)}.`}</p></div>
                {help ? <Button shape="pill" onClick={() => set(help.move.id, help.days)}>Pay {weeks(help.days)} later</Button> : waiting.length > 0 && <Button shape="pill" variant="outline" onClick={() => { setOwn({}); onShifts?.({}); }}>Undo changes</Button>}
              </section>
              <div className="grid grid-cols-1 gap-x-12 gap-y-8 @4xl/page:grid-cols-[1.35fr_1fr]">
                <section aria-label="Next payments"><div className="flex items-baseline justify-between"><h2 className="text-[15px] font-semibold tracking-tight">Next payments</h2><Button size="xs" variant="ghost" onClick={() => go('all')}>See all {moves.length}</Button></div>{rows(moves.slice(0, 6))}</section>
                <section aria-label="Weeks"><div className="mb-2 flex items-baseline justify-between"><h2 className="text-[15px] font-semibold tracking-tight">Weeks</h2>{legend}</div>{bars()}</section>
              </div>
            </div>}
      </HorizonShell>
      <Toaster />
    </>
  );
}

export function demoData(today: string): CashAheadData {
  const m = (id: number, who: string, what: string, inDays: number, amount: number, fixed?: boolean): Move => ({ id: `M-${id}`, who, what, day: dayPlus(today, inDays), amount, fixed });
  return {
    name: 'Saltmarsh', user: 'Arun Nayar', today, keep: 300000,
    past: [612, 598, 640, 640, 571, 566, 702, 688, 655, 655, 610, 734, 721, 698, 642, 642, 630, 588, 676, 690, 684].map((v) => v * 1000),
    moves: [
      m(1, 'Quayside Hotel', 'Bill 2041', -4, 86000), m(2, 'Office rent', 'Every month', 2, -95000, true), m(3, 'Fern Packaging', 'Boxes, bill 318', 4, -124000), m(4, 'Bright Dental', 'Bill 2046', 5, 68000), m(5, 'Salaries', '7 people', 7, -286000, true),
      m(6, 'Timber Yard', 'Oak boards, bill 77', 9, -148000), m(7, 'Milton School', 'Bill 2049', 12, 172000), m(8, 'GST', 'Last month', 14, -74000, true), m(9, 'Harbour House', 'Bill 2050', 17, 246000), m(10, 'Van service', 'Yearly check', 19, -38000),
      m(11, 'Paper Boat Books', 'Bill 2052', 23, 94000), m(12, 'Varnish and glue', 'Bill 1190', 26, -52000), m(13, 'Quayside Hotel', 'Bill 2055', 30, 215000), m(14, 'Office rent', 'Every month', 32, -95000, true), m(15, 'Salaries', '7 people', 37, -286000, true), m(16, 'Cedar Clinic', 'Bill 2058', 39, 188000),
    ],
  };
}

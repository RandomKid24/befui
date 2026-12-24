'use client';

import * as React from 'react';
import { Avatar } from '@/components/ui/avatar';
import { Flood, FloodShell } from '@/components/ui/flood-shell';
import { formatCurrency, formatDay, plural } from '@/components/ui/format';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { cn } from '@/lib/utils';

export interface GoalFloodData {
  name: string; user: string; today: string;
  people: readonly { id: string; name: string; goal: number }[];
  sales: readonly { day: string; person: string; amount: number }[];
}

const brief = (n: number) => formatCurrency(Math.round(n), { compact: true });

/** The month against its goal, as large as the screen. Every stripe of the blue is one day of sales, as wide as what it brought. Pick a person and the flood goes to where they are. */
export default function GoalFlood({ data: given, person = '', className = 'h-[max(40rem,min(56rem,100dvh-2.5rem))] rounded-[2rem]' }: { data?: GoalFloodData; /** Empty for everybody. */ person?: string; className?: string }) {
  const [demo] = React.useState(() => given ?? demoData(new Date().toISOString().slice(0, 10))), { name, user, today, people, sales } = given ?? demo;
  const [who, setWho] = React.useState(person), [over, setOver] = React.useState<number | null>(null);
  const month = today.slice(0, 7), last = new Date(Date.UTC(+month.slice(0, 4), +month.slice(5), 0)).getUTCDate(), date = +today.slice(8), left = last - date;
  const of = (id: string) => { const rows = sales.filter((s) => s.day.startsWith(month) && s.day <= today && (!id || s.person === id)), goal = id ? people.find((p) => p.id === id)?.goal ?? 0 : people.reduce((a, p) => a + p.goal, 0), sum = rows.reduce((a, s) => a + s.amount, 0); return { rows, goal, sum, share: goal ? sum / goal : 0 }; };
  const now = of(who), days = Array.from({ length: date }, (_, i) => { const day = `${month}-${String(i + 1).padStart(2, '0')}`; return { day, amount: now.rows.filter((s) => s.day === day).reduce((a, s) => a + s.amount, 0) }; }).filter((d) => d.amount > 0);
  // a month above its goal still fits: then the whole width is what was sold
  const width = Math.max(now.goal, now.sum, 1), ends = days.map((_, i) => days.slice(0, i + 1).reduce((a, d) => a + d.amount, 0) / width), due = Math.min(1, (now.goal * date) / last / width), togo = Math.max(0, now.goal - now.sum), first = who && people.find((p) => p.id === who)?.name.split(' ')[0], hit = over == null ? undefined : days[over];
  const tabs = [{ id: '', name: 'Everybody' }, ...people];

  return (
    <FloodShell className={className} value={now.sum / width}
      onPointerMove={(e) => { const b = e.currentTarget.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, i = ends.findIndex((end) => (getComputedStyle(e.currentTarget).direction === 'rtl' ? 1 - x : x) <= end); setOver(i < 0 || (e.target as Element).closest('[role=radiogroup], header') ? null : i); }} onPointerLeave={() => setOver(null)}
      under={<div className="absolute inset-0">{days.map((d, i) => <span key={d.day} style={{ insetInlineStart: `${(ends[i - 1] ?? 0) * 100}%`, width: `${(d.amount / width) * 100}%` }} className={cn('absolute inset-y-0 border-e border-white/15 transition-[inset-inline-start,width,background-color] duration-(--dur-medium) motion-reduce:transition-none', over === i ? 'bg-black/35' : i % 2 ? 'bg-black/8' : '')} />)}</div>}
      brand={<span className="flex items-center gap-2.5 text-[15px] font-semibold tracking-tight"><span aria-hidden className="size-5 rounded-full bg-linear-to-r from-primary from-60% to-primary/25 to-60% rtl:bg-linear-to-l" />{name}</span>}
      actions={<><ThemeToggle className="size-10 rounded-full" /><Avatar name={user} size="md" /></>}
      dock={<>
        <ul aria-label="Sales by day" className="sr-only">{days.map((d) => <li key={d.day}>{formatDay(d.day)}, {formatCurrency(d.amount)}</li>)}</ul>
        <div role="radiogroup" aria-label="Whose goal" className="grid grid-cols-3 gap-1.5 rounded-[1.75rem] bg-background p-1.5 shadow-lg @4xl/flood:flex @4xl/flood:gap-2 @4xl/flood:p-2">{tabs.map((t) => { const x = of(t.id), on = t.id === who; return (
          <label key={t.id} className={cn('relative cursor-pointer rounded-[1.25rem] outline-offset-2 transition-[flex-grow] duration-(--dur-medium) has-focus-visible:outline-2 has-focus-visible:outline-ring @4xl/flood:flex-1', on && 'ring-2 ring-foreground @4xl/flood:grow-[1.5]')}>
            <input type="radio" name="goal-flood" className="sr-only" checked={on} onChange={() => { setWho(t.id); setOver(null); }} />
            <Flood value={x.share} className="rounded-[1.25rem] bg-secondary"><span className="flex h-14 flex-col justify-center px-3 @4xl/flood:h-16 @4xl/flood:px-4"><span className="truncate text-[13px] font-medium">{t.name}</span><span className="text-lg font-semibold leading-6 tracking-tight tabular-nums">{Math.round(x.share * 100)}%</span></span></Flood>
          </label>
        ); })}</div>
      </>}>
      <div className="flex size-full flex-col px-5 pb-44 pt-20 @3xl/flood:px-10 @3xl/flood:pb-36 @3xl/flood:pt-24">
        <h1 className="text-lg font-semibold tracking-tight @3xl/flood:text-2xl">{first ? `${first}, ` : ''}{formatDay(today, { month: 'long' })}</h1>
        <p className="mt-1 h-5 text-sm tabular-nums">{hit ? `${formatDay(hit.day, { weekday: 'long', day: 'numeric', month: 'long' })}: ${formatCurrency(hit.amount)}` : `${brief(now.sum)} of ${brief(now.goal)}`}</p>
        <p dir="ltr" className="my-auto text-center whitespace-nowrap text-[min(56cqw,128cqh_-_31rem)] font-semibold leading-[0.74] tracking-[-0.075em]">{Math.round(now.share * 100)}<span className="ms-[0.12em] text-[0.4em] tracking-normal">%</span></p>
        <div className="flex items-end justify-between gap-6 text-lg font-semibold leading-6 tracking-tight @3xl/flood:text-3xl @3xl/flood:leading-9"><p className="max-w-[22ch]">{togo === 0 ? `Goal reached${left ? `, ${plural(left, 'day')} early` : ''}` : left ? `${brief(togo / left)} a day for ${plural(left, 'day')} gets you there` : `${brief(togo)} short on the last day`}</p>{togo > 0 && <p className="shrink-0 text-end">{brief(togo)}<br />to go</p>}</div>
      </div>
      {togo > 0 && <span className="absolute inset-y-0 border-s-2 border-dashed border-current" style={{ insetInlineStart: `${due * 100}%` }}><span className={cn('absolute top-22 flex', due > now.sum / width && due < 0.95 ? 'start-1.5' : 'end-1.5')}><span className="whitespace-nowrap text-xs font-medium [writing-mode:vertical-rl]">Should be here</span></span></span>}
    </FloodShell>
  );
}

export function demoData(today: string): GoalFloodData {
  const people = [{ id: 'asha', name: 'Asha Rao', goal: 1400000 }, { id: 'ben', name: 'Ben Costa', goal: 1200000 }, { id: 'zoya', name: 'Zoya Mir', goal: 1000000 }, { id: 'karl', name: 'Karl Lund', goal: 900000 }, { id: 'ira', name: 'Ira Sen', goal: 500000 }], pace = [1.12, 0.84, 0.66, 0.92, 1.36];
  const last = new Date(Date.UTC(+today.slice(0, 4), +today.slice(5, 7), 0)).getUTCDate();
  return { name: 'Northpine', user: 'Asha Rao', today, people, sales: Array.from({ length: +today.slice(8) }, (_, d) => people.flatMap((p, i) => { const k = (d * 7 + i * 5) % 9; return k < 4 ? [{ day: `${today.slice(0, 8)}${String(d + 1).padStart(2, '0')}`, person: p.id, amount: Math.round(((p.goal * pace[i]!) / last) * [1.2, 3.4, 1.9, 2.5][k]! / 100) * 100 }] : []; })).flat() };
}

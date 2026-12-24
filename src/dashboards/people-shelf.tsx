'use client';

import * as React from 'react';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { dayGap, dayPlus, formatCurrency, formatDay, plural } from '@/components/ui/format';
import { CakeIcon, CheckIcon, StarIcon } from '@/components/ui/icons';
import { ShelfShell, type ShelfPage } from '@/components/ui/shelf-shell';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { cn } from '@/lib/utils';

export interface ShelfPerson { id: string; name: string; team: string; /** When they came in today, '09:10'. */ came?: string; /** Why they are not here. */ away?: string }
export interface ShelfLeave { id: string; person: string; from: string; to: string; kind: string; /** Still waits for a yes. */ asked?: boolean }
export interface PeopleShelfData {
  name: string; user: string; today: string; payday: string;
  people: readonly ShelfPerson[]; leave: readonly ShelfLeave[];
  /** How many people are at each step: applied, talked to, trial day, offer. */
  roles: readonly { title: string; team: string; steps: readonly [number, number, number, number] }[];
  pay: readonly { team: string; amount: number }[];
  moments: readonly { person: string; day: string; what: string }[];
}
export type PeopleShelfAct = { kind: 'leave'; id: string; yes: boolean };

const STEPS = ['Applied', 'Talked to', 'Trial day', 'Offer'], DAYS = 14;
const brief = (n: number) => formatCurrency(Math.round(n), { compact: true }), sum = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0);
const shades = ['bg-[color-mix(in_oklab,var(--primary)_28%,#070b18)] text-white', 'bg-[color-mix(in_oklab,var(--primary)_60%,#070b18)] text-white', 'bg-[color-mix(in_oklab,var(--primary)_92%,black)] text-white dark:bg-[color-mix(in_oklab,var(--primary)_78%,black)]', 'bg-[color-mix(in_oklab,var(--primary)_38%,var(--background))]', 'bg-[color-mix(in_oklab,var(--primary)_17%,var(--background))]'];

/** The people of a company on one shelf: who is here, who is off, who you are hiring, what you pay and what there is to celebrate. */
export default function PeopleShelf({ data: given, page = 'here', onNavigate, onAct, className = 'h-[max(40rem,min(58rem,100dvh-2.5rem))] rounded-[2rem]' }: {
  data?: PeopleShelfData;
  page?: string;
  onNavigate?: (page: string) => void;
  onAct?: (act: PeopleShelfAct) => void;
  className?: string;
}) {
  const [demo] = React.useState(() => given ?? demoData(new Date().toISOString().slice(0, 10))), data = given ?? demo, { today } = data;
  const [at, setAt] = React.useState(page), [said, setSaid] = React.useState<Readonly<Record<string, boolean>>>({});
  const person = new Map(data.people.map((p) => [p.id, p])), name = (id: string) => person.get(id)?.name ?? id, teams = [...new Set(data.people.map((p) => p.team))];
  const here = data.people.filter((p) => p.came), leave = data.leave.filter((l) => said[l.id] !== false).map((l) => ({ ...l, asked: l.asked && !said[l.id] })), asked = leave.filter((l) => l.asked), off = leave.filter((l) => l.to >= today && dayGap(today, l.from) < DAYS).sort((a, b) => (a.from < b.from ? -1 : 1));
  const say = (id: string, yes: boolean) => { setSaid({ ...said, [id]: yes }); onAct?.({ kind: 'leave', id, yes }); };
  const slots = Array.from({ length: 8 }, (_, i) => 480 + i * 15), arrived = slots.map((s) => here.filter((p) => { const [h = 0, m = 0] = p.came!.split(':').map(Number), t = h * 60 + m; return t >= s && t < s + 15; }).length), rush = Math.max(1, ...arrived);
  const pay = sum(data.pay.map((p) => p.amount)), seats = data.roles.length, toPay = dayGap(today, data.payday), most = Math.max(1, ...data.roles.map((r) => r.steps[0]));
  const days = Array.from({ length: DAYS }, (_, i) => dayPlus(today, i)), weekend = (d: string) => [0, 6].includes(new Date(d).getUTCDay());
  const moments = [...data.moments].filter((m) => m.day >= today).sort((a, b) => (a.day < b.day ? -1 : 1));

  const pages: ShelfPage[] = [
    { id: 'here', label: 'Here today', figure: here.length, note: formatDay(today, { weekday: 'long', day: 'numeric', month: 'long' }), body: (
      <div className="grid grid-cols-1 content-between gap-8">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <p className="flex items-end gap-4"><span className="text-[7rem] font-semibold leading-[0.8] tracking-[-0.05em] @2xl/page:text-[12rem]">{here.length}</span><span className="pb-1 text-sm text-muted-foreground">of {data.people.length}<br />are in</span></p>
          <div role="img" aria-label={`Came in: ${slots.map((s, i) => `${clock(s)} ${arrived[i]}`).join(', ')}`} className="flex h-28 w-full max-w-md gap-2 @2xl/page:h-40">{slots.map((s, i) => <span key={s} className="flex flex-1 flex-col"><span className="relative flex-1"><span className={cn('absolute inset-x-0 bottom-0 min-h-1.5 rounded-lg', arrived[i] === rush ? 'bg-primary' : 'bg-primary/20')} style={{ height: `${(arrived[i]! / rush) * 100}%` }} /></span><span className="mt-2 text-center text-[11px] tabular-nums text-muted-foreground">{i % 2 ? '\u00a0' : clock(s)}</span></span>)}</div>
        </div>
        <ul className="grid gap-x-10 @3xl/page:grid-cols-2">{teams.map((t) => { const all = data.people.filter((p) => p.team === t), out = all.filter((p) => !p.came); return (
          <li key={t} className="border-t py-4"><p className="flex justify-between text-sm"><span className="font-medium">{t}</span><span className="tabular-nums text-muted-foreground">{all.length - out.length} of {all.length}</span></p>
            <div className="mt-3 flex flex-wrap gap-1.5">{all.map((p) => <span key={p.id} title={p.came ? `${p.name}, since ${p.came}` : `${p.name}, ${p.away?.toLowerCase() ?? 'not here'}`} className={cn('rounded-full', !p.came && 'grayscale outline-1 outline-offset-2 outline-dashed outline-foreground')}><Avatar name={p.name} size="md" /></span>)}</div>
            <p className="mt-2.5 text-xs text-muted-foreground">{out.length ? out.map((p) => `${p.name.split(' ')[0]}, ${p.away?.toLowerCase() ?? 'not here'}`).join('. ') : 'Everybody is here'}</p></li>
        ); })}</ul>
      </div>
    ) },
    { id: 'off', label: 'Time off', figure: off.length, note: 'The next two weeks', body: (
      <div className="grid grid-cols-1 content-start gap-7">
        {asked.length > 0 && <ul className="grid grid-cols-1 gap-3 @2xl/page:grid-cols-2">{asked.map((l) => <li key={l.id} className="flex items-center gap-3 rounded-[1.5rem] bg-secondary p-4"><Avatar name={name(l.person)} size="md" /><div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{name(l.person)}</p><p className="text-xs text-muted-foreground">{l.kind}, {formatDay(l.from)} to {formatDay(l.to)}</p></div><Button size="sm" shape="pill" variant="ghost" aria-label={`Say no to ${name(l.person)}`} onClick={() => say(l.id, false)}>No</Button><Button size="sm" shape="pill" aria-label={`Say yes to ${name(l.person)}`} onClick={() => say(l.id, true)}>Yes</Button></li>)}</ul>}
        <div role="group" aria-label="Calendar" tabIndex={0} className="-mx-1 overflow-x-auto rounded-2xl px-1 outline-none focus-visible:ring-2 focus-visible:ring-ring"><div className="relative min-w-[42rem]">
          <div aria-hidden className="absolute inset-0 grid grid-cols-14 gap-1">{days.map((d) => <span key={d} className={cn('rounded-2xl', d === today ? 'bg-primary/20' : weekend(d) ? 'bg-foreground/6' : 'bg-secondary/60')} />)}</div>
          <div aria-hidden className="relative grid grid-cols-14 gap-1 py-3 text-center text-[11px] text-muted-foreground">{days.map((d) => <span key={d} className={cn(d === today && 'font-semibold text-foreground')}>{formatDay(d, { weekday: 'short' })}<br /><span className="text-base font-semibold tabular-nums text-foreground">{formatDay(d, { day: 'numeric' })}</span></span>)}</div>
          <ul className="relative grid gap-2 pb-4">{off.map((l, i) => { const a = Math.max(0, dayGap(today, l.from)), b = Math.min(DAYS - 1, dayGap(today, l.to)); return <li key={l.id} className="grid grid-cols-14 gap-1"><span title={`${name(l.person)}, ${l.kind.toLowerCase()}, ${formatDay(l.from)} to ${formatDay(l.to)}`} className={cn('flex h-10 min-w-0 items-center gap-2 rounded-full p-1 pe-3 text-xs font-medium', l.asked ? 'border-2 border-dashed border-primary bg-background p-0.5' : shades[i % 3])} style={{ gridColumn: `${a + 1} / ${b + 2}` }}><span className="rounded-full bg-background"><Avatar name={name(l.person)} size="sm" /></span><span className="truncate">{b > a ? name(l.person).split(' ')[0] : ''}<span className="sr-only">, {l.kind.toLowerCase()}, {formatDay(l.from)} to {formatDay(l.to)}{l.asked && ', not decided'}</span></span></span></li>; })}</ul>
        </div></div>
        {!off.length && <p className="text-sm text-muted-foreground">Nobody is off.</p>}
      </div>
    ) },
    { id: 'hiring', label: 'Hiring', figure: seats, note: `${plural(seats, 'open seat')}, ${plural(sum(data.roles.map((r) => r.steps[0])), 'person', 'people')} applied`, body: (
      <ul className="grid">{data.roles.map((r) => (
        <li key={r.title} className="grid items-center gap-4 border-t py-5 first:border-0 first:pt-0 @2xl/page:grid-cols-[11rem_minmax(0,1fr)]"><div><p className="text-base font-semibold tracking-tight">{r.title}</p><p className="text-xs text-muted-foreground">{r.team}</p></div>
          {/* the area of a circle is the number of people */}
          <ol className="grid grid-cols-4 items-center">{r.steps.map((n, i) => <li key={STEPS[i]} className="grid justify-items-center gap-2"><span className="grid h-28 place-items-center @2xl/page:h-32"><span className={cn('grid aspect-square place-items-center rounded-full font-semibold tabular-nums', n ? ['bg-primary/14', 'bg-primary/30', shades[2], shades[0]][i] : 'border-2 border-dashed text-muted-foreground', n / most > 0.08 ? 'text-lg' : 'text-xs')} style={{ width: `max(1.75rem, ${Math.sqrt(n / most)} * min(7.5rem, 20cqw))` }}>{n}</span></span><span className="text-xs text-muted-foreground">{STEPS[i]}</span></li>)}</ol></li>
      ))}{!seats && <li className="text-sm text-muted-foreground">No open seats.</li>}</ul>
    ) },
    { id: 'pay', label: 'Pay', figure: brief(pay), note: `Goes out ${toPay === 0 ? 'today' : toPay === 1 ? 'tomorrow' : `in ${plural(Math.max(0, toPay), 'day')}, on ${formatDay(data.payday, { day: 'numeric', month: 'long' })}`}`, body: (
      <div className="grid gap-8">
        <p className="text-6xl font-semibold tracking-[-0.05em] tabular-nums @2xl/page:text-8xl">{brief(pay)}</p>
        <ul className="flex h-56 gap-1.5 @2xl/page:h-72">{[...data.pay].sort((a, b) => b.amount - a.amount).map((p, i) => <li key={p.team} title={`${p.team}, ${brief(p.amount)}`} className={cn('@container/pay flex min-w-9 items-end overflow-hidden rounded-[1.5rem]', shades[i % shades.length])} style={{ flex: `${p.amount} 1 0` }}><span className="mx-auto rotate-180 whitespace-nowrap py-4 text-sm font-medium [writing-mode:vertical-rl] @[7rem]/pay:mx-0 @[7rem]/pay:rotate-0 @[7rem]/pay:p-4 @[7rem]/pay:[writing-mode:horizontal-tb]">{p.team}<span className="ms-1 tabular-nums @[7rem]/pay:ms-0 @[7rem]/pay:mt-0.5 @[7rem]/pay:block @[7rem]/pay:text-xl @[7rem]/pay:font-semibold @[7rem]/pay:tracking-tight">{brief(p.amount)}</span></span></li>)}</ul>
        <div><p className="mb-2 flex justify-between text-xs text-muted-foreground"><span>{formatDay(`${today.slice(0, 8)}01`)}</span><span>Pay day, {formatDay(data.payday)}</span></p><span aria-hidden className="flex gap-1">{Array.from({ length: Math.max(1, Math.min(31, Number(today.slice(8)) + Math.max(0, toPay))) }, (_, i) => <span key={i} className={cn('h-8 flex-1 rounded-full', i < Number(today.slice(8)) ? 'bg-primary' : 'bg-primary/15')} />)}</span></div>
      </div>
    ) },
    { id: 'moments', label: 'Moments', figure: moments.length, note: 'Birthdays and years with us', body: (
      <ul className="grid gap-4 @lg/page:grid-cols-2 @4xl/page:grid-cols-3">{moments.map((m, i) => (
        <li key={m.person + m.day} className={cn('flex min-h-52 flex-col justify-between rounded-[1.75rem] p-5', i ? 'bg-secondary' : cn(shades[2], '@lg/page:row-span-2'))}>
          <div className="flex items-start justify-between"><p className={cn('font-semibold leading-none tracking-[-0.05em] tabular-nums', i ? 'text-6xl' : 'text-8xl')}>{formatDay(m.day, { day: 'numeric' })}<span className="mt-1.5 block text-sm font-medium tracking-normal">{formatDay(m.day, { month: 'long' })}</span></p>{m.what === 'Birthday' ? <CakeIcon className="size-5" /> : <StarIcon className="size-5" />}</div>
          <div className="flex items-center gap-3"><span className="rounded-full bg-background"><Avatar name={name(m.person)} size="md" /></span><p className="min-w-0 text-sm"><span className="block truncate font-medium">{name(m.person)}</span><span className={cn('block truncate text-xs', i && 'text-muted-foreground')}>{m.what}{m.day === today && ', today'}</span></p></div>
        </li>
      ))}{!moments.length && <li className="text-sm text-muted-foreground">Nothing to celebrate yet.</li>}</ul>
    ) },
  ];

  return (
    <ShelfShell className={className} pages={pages} value={at} onChange={(id) => { setAt(id); onNavigate?.(id); }}
      brand={<span className="flex items-center gap-2.5 text-[17px] font-semibold tracking-tight"><span aria-hidden className="flex h-7 items-end gap-0.5"><span className="h-7 w-2 rounded-sm bg-[color-mix(in_oklab,var(--primary)_28%,#070b18)] dark:bg-foreground" /><span className="h-5 w-2 rounded-sm bg-primary" /><span className="h-6 w-2 rounded-sm bg-primary/35" /></span>{data.name}</span>}
      actions={<>{asked.length === 0 && <span className="me-2 hidden items-center gap-1.5 text-xs text-muted-foreground @xl/shelf:flex"><CheckIcon className="size-3.5" />Every request has an answer</span>}<ThemeToggle className="size-10 rounded-full" /><Avatar name={data.user} size="md" /></>} />
  );
}
const clock = (m: number) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;

export function demoData(today: string): PeopleShelfData {
  const teams = { Design: 'Mira Shah,Dev Anand,Ila Roy,Kabir Sen,Noor Aziz,Tia Das', Workshop: 'Joel Pinto,Arjun Nair,Sara Khan,Vik Rao,Leo Dias,Uma Iyer,Hari Pal,Gita Bose,Omar Ali', Sales: 'Rhea Menon,Sam Jacob,Pia Gill,Yash Modi,Ana Lobo,Ravi Kher', Office: 'Nina Paul,Karan Vohra,Zoya Mir,Tom Mathew,Esha Jain' };
  const people = Object.entries(teams).flatMap(([team, names]) => names.split(',').map((name) => ({ name, team }))).map((p, i): ShelfPerson => { const t = 480 + ((i * 37) % 71) + (i % 3) * 12, away = { 3: 'Holiday', 9: 'Ill', 13: 'Holiday', 18: 'At a customer', 24: 'Course' }[i]; return { id: `P-${i}`, ...p, ...(away ? { away } : { came: clock(t).padStart(5, '0') }) }; });
  const on = (n: number) => dayPlus(today, n);
  return {
    name: 'Alderwood', user: 'Nina Paul', today, payday: on(7), people,
    leave: [{ id: 'L-1', person: 'P-3', from: on(-2), to: on(3), kind: 'Holiday' }, { id: 'L-2', person: 'P-13', from: on(0), to: on(1), kind: 'Holiday' }, { id: 'L-3', person: 'P-24', from: on(0), to: on(2), kind: 'Course' }, { id: 'L-4', person: 'P-7', from: on(4), to: on(8), kind: 'Holiday', asked: true }, { id: 'L-5', person: 'P-16', from: on(6), to: on(12), kind: 'Holiday' }, { id: 'L-6', person: 'P-1', from: on(9), to: on(11), kind: 'Moving house', asked: true }],
    roles: [{ title: 'Joiner', team: 'Workshop', steps: [34, 12, 4, 1] }, { title: 'Product designer', team: 'Design', steps: [58, 9, 3, 0] }, { title: 'Shop manager', team: 'Sales', steps: [21, 6, 2, 1] }],
    pay: [{ team: 'Workshop', amount: 812000 }, { team: 'Design', amount: 694000 }, { team: 'Sales', amount: 588000 }, { team: 'Office', amount: 402000 }],
    moments: [{ person: 'P-10', day: on(2), what: 'Birthday' }, { person: 'P-6', day: on(5), what: '5 years with us' }, { person: 'P-15', day: on(11), what: 'Birthday' }, { person: 'P-21', day: on(16), what: '1 year with us' }, { person: 'P-0', day: on(23), what: 'Birthday' }],
  };
}

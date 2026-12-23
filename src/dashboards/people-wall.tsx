'use client';

import * as React from 'react';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { FloatingPanel, FloatingStage } from '@/components/ui/floating-stage';
import { dayPlus, formatDay, plural } from '@/components/ui/format';
import { AlertIcon, CalendarCheckIcon, CheckCircleIcon, CheckIcon } from '@/components/ui/icons';
import { Toaster, toast } from '@/components/ui/toast';
import { cn } from '@/lib/utils';

/** `size` people, and `need` is the fewest it can run with. */
export type Team = { id: string; size: number; need: number };
/** `from` is the first day away and `days` how many, both in working days: 0 is the Monday the wall starts with, 5 the Monday after. `id` when a person has more than one. */
export type Leave = { id?: string; who: string; team: string; from: number; days: number; why: string };
// Demo data
const TEAMS: Team[] = [
  { id: 'Support', size: 9, need: 7 }, { id: 'Shops', size: 10, need: 7 }, { id: 'Warehouse', size: 9, need: 7 },
  { id: 'Finance', size: 6, need: 4 }, { id: 'Design', size: 7, need: 4 }, { id: 'Engineering', size: 7, need: 5 },
];
const BOOKED: Leave[] = [
  { who: 'Ravi Menon', team: 'Support', from: 1, days: 3, why: '' }, { who: 'Zoya Khan', team: 'Support', from: 3, days: 2, why: '' },
  { who: 'Farah Ali', team: 'Shops', from: 0, days: 5, why: '' }, { who: 'Dev Patil', team: 'Shops', from: 7, days: 3, why: '' },
  { who: 'Karan Rao', team: 'Warehouse', from: 6, days: 2, why: '' }, { who: 'Nisha Pillai', team: 'Warehouse', from: 7, days: 1, why: '' },
  { who: 'Joel Dsouza', team: 'Finance', from: 3, days: 1, why: '' }, { who: 'Ishaan Roy', team: 'Engineering', from: 2, days: 4, why: '' },
];
const ASKS: Leave[] = [
  { who: 'Meera Nair', team: 'Support', from: 2, days: 3, why: 'A sister’s wedding' },
  { who: 'Arun Das', team: 'Warehouse', from: 6, days: 2, why: 'Family trip' },
  { who: 'Tina George', team: 'Shops', from: 5, days: 5, why: 'Week off' },
  { who: 'Omar Shaikh', team: 'Design', from: 1, days: 1, why: 'Dentist' },
  { who: 'Leela Joshi', team: 'Finance', from: 8, days: 2, why: 'Moving house' },
];
const SPAN = 10, MONDAY = '2026-01-12', SEEN = 6; // working days shown, the first of them, and the most teams, names or dots in one place

const gone = (l: Leave, day: number) => day >= l.from && day < l.from + l.days;
/** How many people a team lacks on a day. 0 means it can run. */
export const lacking = (leaves: Leave[], team: Team, day: number) => Math.max(0, team.need - team.size + leaves.filter((l) => l.team === team.id && gone(l, day)).length);
/** The first day, from the one asked for, on which this leave can start with the team covered all the way. */
export function nextFit(leaves: Leave[], ask: Leave, team: Team) {
  for (let from = ask.from; from + ask.days <= SPAN; from++) {
    const all = [...leaves, { ...ask, from }];
    if (Array.from({ length: ask.days }, (_, i) => lacking(all, team, from + i)).every((n) => !n)) return from;
  }
  return undefined;
}

const key = (l: Leave) => l.id ?? l.who;

// The wall keeps its colours in both themes, so the ink on it does too.
const tile = 'mx-3 overflow-hidden rounded-xl p-5 text-[#0a0c10] @5xl/stage:absolute @5xl/stage:mx-0';
const focus = 'outline-none focus-visible:ring-2 focus-visible:ring-[#0a0c10] focus-visible:ring-inset';
const HATCH = 'bg-[repeating-linear-gradient(135deg,#0a0c10_0_1.5px,transparent_1.5px_5px)]';

/** Two weeks of who is in. Wants the teams, the leave that is agreed and the leave that waits for an answer; it finds the days that go wrong and the first dates that fit. */
export default function PeopleWall({ teams = TEAMS, booked: agreed = BOOKED, asks: waiting = ASKS, monday = MONDAY, onAnswer }: {
  teams?: Team[]; booked?: Leave[]; asks?: Leave[];
  /** The first day shown, a Monday (yyyy-mm-dd). */
  monday?: string;
  /** Someone got a yes. `leave.from` is another day than asked for when other dates were offered. `yes` is false when it is undone. */
  onAnswer?: (leave: Leave, yes: boolean) => void;
}) {
  const date = (day: number) => dayPlus(monday, day + Math.floor(day / 5) * 2);
  const short = (day: number) => formatDay(date(day), { weekday: 'short', day: 'numeric' }), long = (day: number) => formatDay(date(day), { weekday: 'long', day: 'numeric', month: 'long' });
  const span = (from: number, days: number) => (days === 1 ? long(from) : `${short(from)} to ${short(from + days - 1)} ${formatDay(date(from + days - 1), { month: 'long' })}`);
  const team = (id: string) => teams.find((t) => t.id === id) ?? { id, size: 0, need: 0 };
  const [booked, setBooked] = React.useState(agreed);
  const [asks, setAsks] = React.useState(waiting);
  const [seen, setSeen] = React.useState([agreed, waiting]);
  if (seen[0] !== agreed || seen[1] !== waiting) { setSeen([agreed, waiting]); setBooked(agreed); setAsks(waiting); }
  const [who, setWho] = React.useState(waiting[0] && key(waiting[0]));
  // the first day this one would leave the team short, or else the first day away
  const trouble = (a: Leave, taken: Leave[]) => Array.from({ length: a.days }, (_, i) => a.from + i).find((d) => lacking([...taken, a], team(a.team), d)) ?? a.from;
  const [day, setDay] = React.useState(() => (waiting[0] ? trouble(waiting[0], agreed) : 0));
  const ask = asks.find((a) => key(a) === who) ?? asks[0];
  const plan = ask ? [...booked, ask] : booked;
  const missing = (d: number) => teams.map((t) => ({ t, n: lacking(plan, t, d) })).filter((x) => x.n);
  const bad = ask ? Array.from({ length: ask.days }, (_, i) => ask.from + i).filter((d) => lacking(plan, team(ask.team), d)) : [];
  const fit = ask && bad.length ? nextFit(booked, ask, team(ask.team)) : undefined;
  const absent = plan.filter((l) => gone(l, day));
  const everyone = teams.reduce((n, t) => n + t.size, 0);
  // with many teams, the ones that matter on this day come first
  const away = (t: Team) => absent.filter((l) => l.team === t.id).length;
  const rows = teams.length > SEEN ? [...teams].sort((a, b) => lacking(plan, b, day) - lacking(plan, a, day) || away(b) / b.size - away(a) / a.size).slice(0, SEEN) : teams;

  const pick = (a: Leave | undefined, taken: Leave[]) => {
    if (!a) return;
    setWho(key(a));
    setDay(trouble(a, taken));
  };
  const answer = (yes: Leave) => {
    const before = { booked, asks };
    const left = asks.filter((a) => a !== ask), taken = [...booked, yes];
    setBooked(taken); setAsks(left); pick(left[0], taken); onAnswer?.(yes, true);
    toast.success(yes === ask ? `${yes.who} is off, ${span(yes.from, yes.days)}` : `${yes.who} is offered ${span(yes.from, yes.days)}`, undefined, { action: { label: 'Undo', onClick: () => { setBooked(before.booked); setAsks(before.asks); pick(ask, before.booked); onAnswer?.(yes, false); } } });
  };

  return (
    <>
      <Toaster />
      <FloatingStage height={790} className="rounded-2xl border bg-[#0a0c10]">
        {/* who is in, one square per person */}
        <div className={cn(tile, 'mt-3 bg-[#3b82f6] @5xl/stage:mt-0 @5xl/stage:start-2 @5xl/stage:top-2 @5xl/stage:h-[30rem] @5xl/stage:w-[calc(60%-0.75rem)] @5xl/stage:p-7')}>
          <h1><span className="block text-sm font-medium">{long(day)}</span><span className="mt-2 block text-8xl font-semibold leading-[0.85] tracking-tighter tabular-nums @5xl/stage:text-[8.5rem]">{everyone - absent.length}</span><span className="mt-3 block text-sm font-medium">of {everyone} people {ask && absent.includes(ask) ? 'would be' : 'are'} in</span></h1>
          <ul className="mt-7 grid gap-4 @5xl/stage:absolute @5xl/stage:inset-y-7 @5xl/stage:end-7 @5xl/stage:mt-0 @5xl/stage:w-[min(24rem,calc(100%-24.5rem))] @5xl/stage:content-between @5xl/stage:gap-0">
            {rows.map((t) => {
              const off = plan.filter((l) => l.team === t.id && gone(l, day)), n = lacking(plan, t, day);
              const each = Math.ceil(t.size / 10), squares = Math.ceil(t.size / each), empty = Math.min(squares, Math.ceil(off.length / each)); // a big team gets one square for a few people
              return (
                <li key={t.id}>
                  <p className="flex items-center justify-between gap-2 text-[13px]"><span className="font-semibold">{t.id}</span>{n ? <span className="inline-flex items-center gap-1 rounded bg-[#0a0c10] px-1.5 py-0.5 text-xs font-medium text-[#93c5fd]"><AlertIcon className="size-3" />{n} short, needs {t.need}</span> : <span className="tabular-nums">{t.size - off.length} in, needs {t.need}</span>}</p>
                  <div aria-hidden className="mt-1.5 grid grid-cols-10 gap-1.5">
                    {Array.from({ length: squares }, (_, i) => { const l = off[i - (squares - empty)]; return <span key={i} title={each > 1 ? `${each} people` : l?.who} className={cn('grid aspect-square place-items-center rounded-md border-2 border-[#0a0c10] text-xs font-bold transition-colors duration-(--dur-base)', !l ? 'bg-[#0a0c10]' : l === ask ? 'border-dashed' : HATCH)}>{l === ask && '?'}</span>; })}
                  </div>
                </li>
              );
            })}
            {teams.length > SEEN && <li className="text-xs font-medium">{plural(teams.length - SEEN, 'more team', 'more teams')} {missing(day).length > SEEN ? 'not shown' : 'with enough people'}</li>}
          </ul>
        </div>

        <div className={cn(tile, 'bg-[#d946ef] @5xl/stage:end-2 @5xl/stage:top-2 @5xl/stage:h-[18rem] @5xl/stage:w-[calc(40%-0.75rem)]')}>
          <h2 className="flex items-end gap-2.5 text-sm font-medium"><span className="text-5xl font-semibold leading-[0.8] tracking-tight tabular-nums">{asks.length}</span> {asks.length === 1 ? 'person waits for an answer' : 'people wait for an answer'}</h2>
          <ul className="-mx-2 mt-4 grid max-h-80 grid-cols-1 gap-0.5 overflow-y-auto @5xl/stage:max-h-[12.5rem]">
            {asks.map((a) => (
              <li key={key(a)}><button type="button" aria-pressed={a === ask} onClick={() => pick(a, booked)} className={cn('flex w-full items-center gap-3 rounded-md px-2 py-2.5 text-start text-sm transition-colors duration-(--dur-fast) hover:bg-[#0a0c10]/10 aria-pressed:bg-[#0a0c10] aria-pressed:text-[#f0abfc]', focus)}><span className="max-w-[55%] shrink-0 truncate font-semibold">{a.who}</span> <span className="min-w-0 flex-1 truncate text-end">{a.team}</span> <span className="w-28 shrink-0 whitespace-nowrap text-end tabular-nums">{a.days === 1 ? short(a.from) : `${short(a.from)}, ${a.days} days`}</span></button></li>
            ))}
          </ul>
        </div>

        <FloatingPanel title={ask ? ask.who : 'All answered'} note={ask ? `${ask.team}. ${ask.why}` : 'Nobody is waiting'} x="1.75rem" y="21rem" width={324} className="rounded-2xl bg-card shadow-2xl" bodyClassName="pb-5">
          {ask ? (
            <>
              <div className="flex items-center gap-3"><Avatar name={ask.who} size="lg" /><p className="text-2xl font-semibold leading-tight tracking-tight">{ask.days === 1 ? '1 day' : `${ask.days} days`}<span className="block text-[13px] font-normal tracking-normal text-muted-foreground">{span(ask.from, ask.days)}</span></p></div>
              <p role="status" className={cn('mt-4 flex gap-2 rounded-lg p-3 text-[13px]', bad.length ? 'bg-destructive/10' : 'bg-success/10')}>
                {bad.length ? <AlertIcon className="mt-0.5 size-4 shrink-0 text-destructive" /> : <CheckCircleIcon className="mt-0.5 size-4 shrink-0 text-success" />}
                <span>{bad.length ? `${ask.team} would be short on ${bad.map(short).join(', ')}. It needs ${team(ask.team).need} people.` : `${ask.team} still has the ${team(ask.team).need} people it needs on every day.`}</span>
              </p>
              <div className="mt-4 grid gap-2">
                {fit !== undefined && <Button onClick={() => answer({ ...ask, from: fit })}><CalendarCheckIcon />Offer {span(fit, ask.days)}</Button>}
                <Button variant={bad.length ? 'outline' : 'primary'} onClick={() => answer(ask)}><CheckIcon />{bad.length ? 'Say yes anyway' : 'Say yes'}</Button>
              </div>
            </>
          ) : !onAnswer && waiting.length > 0 && <Button variant="outline" onClick={() => { setBooked(agreed); setAsks(waiting); pick(waiting[0], agreed); }}>Start again</Button>}
        </FloatingPanel>

        <div className={cn(tile, 'bg-[#0d9d7a] @5xl/stage:end-2 @5xl/stage:top-[19rem] @5xl/stage:h-[11.5rem] @5xl/stage:!py-4 @5xl/stage:w-[calc(40%-0.75rem)]')}>
          <h2 className="text-sm font-medium">Away on {short(day)}</h2>
          <ul className="mt-2.5 columns-2 gap-5 text-sm">
            {absent.slice(0, absent.length > SEEN ? SEEN - 1 : SEEN).map((l) => <li key={key(l)} className="mb-2 break-inside-avoid"><span className="font-semibold">{l.who}</span><span className="block text-xs">{l === ask ? 'Only if you say yes' : l.from + l.days < SPAN ? `Back ${short(l.from + l.days)}` : `Back after ${formatDay(date(SPAN - 1))}`}</span></li>)}
            {absent.length > SEEN && <li className="font-semibold">and {absent.length - SEEN + 1} more</li>}
            {!absent.length && <li className="text-2xl font-semibold tracking-tight">Nobody. A full house.</li>}
          </ul>
        </div>

        {/* two weeks, one dot per person away */}
        <div className={cn(tile, 'bg-[#d97706] !p-3 @5xl/stage:inset-x-2 @5xl/stage:bottom-2 @5xl/stage:top-[31rem] @5xl/stage:!ps-[23.5rem]')}>
          <div className="grid h-full grid-cols-5 gap-1 @5xl/stage:grid-cols-10" role="group" aria-label="Pick a day">
            {Array.from({ length: SPAN }, (_, d) => {
              const off = plan.filter((l) => gone(l, d)), n = missing(d).length;
              return (
                <button key={d} type="button" aria-pressed={d === day} aria-label={`${long(d)}, ${off.length} away${n ? `, ${missing(d).map((x) => x.t.id).join(' and ')} short` : ''}`} onClick={() => setDay(d)}
                  className={cn('group flex min-h-36 flex-col items-center justify-end gap-1.5 rounded-lg px-1 pb-3 pt-3 transition-colors duration-(--dur-fast) hover:bg-[#0a0c10]/10 aria-pressed:bg-[#0a0c10] aria-pressed:text-[#fbbf24]', focus)}>
                  {n > 0 && <span className="mb-auto inline-flex items-center gap-1 text-xs font-semibold"><AlertIcon className="size-3.5" />Short</span>}
                  {off.length <= SEEN + 1 && off.map((l) => <span key={key(l)} className={cn('size-4 rounded-full border-2 border-current', l !== ask && 'bg-current', l === ask && 'border-dashed')} />)}
                  <span className="mt-1 text-2xl font-semibold leading-none tracking-tight tabular-nums @5xl/stage:text-3xl">{off.length}</span>
                  <span className="text-xs font-medium">{short(d)}</span>
                </button>
              );
            })}
          </div>
        </div>
      </FloatingStage>
    </>
  );
}

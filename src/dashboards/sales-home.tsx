'use client';

import * as React from 'react';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Cut, CutoutShell, onFrame, type CutoutItem } from '@/components/ui/cutout-shell';
import { dayGap, dayPlus, formatCurrency, formatDay, plural } from '@/components/ui/format';
import { ArrowUpRightIcon, BriefcaseIcon, CallIcon, CheckIcon, FileTextIcon, HomeIcon, MailIcon, SearchIcon, UsersIcon } from '@/components/ui/icons';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { Toaster, toast } from '@/components/ui/toast';
import { cn } from '@/lib/utils';

export const STAGES = ['Talking', 'Offer sent', 'Agreeing terms', 'Ready to sign'] as const;
export interface Deal { id: string; who: string; person: string; what: string; value: number; /** Place in STAGES. */ stage: number; /** Day it should close, '2026-03-14'. */ close: string; next: string }
export interface Task { id: string; at: string; who: string; what: string; done?: boolean }
export interface SalesHomeData { name: string; user: string; today: string; deals: readonly Deal[]; tasks: readonly Task[]; /** Won in each of the last months, this one last. */ won: readonly { label: string; value: number }[] }
export type SalesHomeAct = { kind: 'stage'; deal: string; stage: number } | { kind: 'won'; deal: string } | { kind: 'done'; task: string; done: boolean };

const money = (n: number) => formatCurrency(Math.round(n), { compact: true });
const sum = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0);
const NAV: readonly CutoutItem[] = [{ id: 'home', label: 'Home', icon: <HomeIcon /> }, { id: 'deals', label: 'Deals', icon: <BriefcaseIcon /> }, { id: 'people', label: 'People', icon: <UsersIcon /> }, { id: 'offers', label: 'Offers', icon: <FileTextIcon /> }];
const round = 'grid size-11 place-items-center rounded-full outline-none transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-ring';

/** The home screen of somebody who sells: what was won, where the open deals stand, which one to move today. Press a stage and the list follows. */
export default function SalesHome({ data: given, page = 'home', onNavigate, onAct, className = 'h-[max(40rem,min(58rem,100dvh-2.5rem))] rounded-[2rem]' }: {
  data?: SalesHomeData;
  page?: string;
  /** Called with the menu item. Without it the menu shows the same data as a list. */
  onNavigate?: (page: string) => void;
  onAct?: (act: SalesHomeAct) => void;
  className?: string;
}) {
  const [demo] = React.useState(() => given ?? demoData(new Date().toISOString().slice(0, 10))), data = given ?? demo;
  const [at, setAt] = React.useState(page), [stage, setStage] = React.useState(page === 'offers' ? 1 : undefined), [find, setFind] = React.useState(''), [open, setOpen] = React.useState<string>();
  const [moved, setMoved] = React.useState<Readonly<Record<string, number>>>({}), [ticked, setTicked] = React.useState<Readonly<Record<string, boolean>>>({}), [bar, setBar] = React.useState<number>();
  const search = React.useRef<HTMLInputElement>(null);
  // a deal moved past the last stage is won
  const deals = data.deals.map((d) => ({ ...d, stage: moved[d.id] ?? d.stage })), live = deals.filter((d) => d.stage < STAGES.length), extra = sum(deals.filter((d) => d.stage >= STAGES.length).map((d) => d.value));
  const won = data.won.map((w, i) => (i === data.won.length - 1 ? { ...w, value: w.value + extra } : w)), now = won.at(-1), last = won.at(-2), top = Math.max(1, ...won.map((w) => w.value)), shownBar = won[bar ?? won.length - 1];
  const stages = STAGES.map((label, i) => { const of = live.filter((d) => d.stage === i); return { label, n: of.length, value: sum(of.map((d) => d.value)) }; }), high = Math.max(1, ...stages.map((s) => s.value));
  const rows = live.filter((d) => (stage === undefined || d.stage === stage) && `${d.who} ${d.person} ${d.what}`.toLowerCase().includes(find.trim().toLowerCase())).sort((a, b) => (a.close < b.close ? -1 : 1));
  const tasks = data.tasks.map((t) => ({ ...t, done: ticked[t.id] ?? !!t.done })), left = tasks.filter((t) => !t.done).length, week = live.filter((d) => dayGap(data.today, d.close) < 7);
  const when = (d: Deal) => { const n = dayGap(data.today, d.close); return n < 0 ? `${plural(-n, 'day')} late` : n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : formatDay(d.close, { weekday: 'short', day: 'numeric', month: 'short' }); };
  const forward = (d: Deal) => {
    const to = d.stage + 1, was = moved;
    setMoved({ ...moved, [d.id]: to });
    onAct?.(to < STAGES.length ? { kind: 'stage', deal: d.id, stage: to } : { kind: 'won', deal: d.id });
    toast.success(to < STAGES.length ? `${d.who} is now at ${STAGES[to]!.toLowerCase()}` : `${d.who} is won`, undefined, { action: { label: 'Undo', onClick: () => { setMoved(was); onAct?.({ kind: 'stage', deal: d.id, stage: d.stage }); } } });
  };
  const go = (id: string) => { setAt(id); setStage(id === 'offers' ? 1 : undefined); onNavigate?.(id); };

  const list = (
    <section aria-label="Open deals" className="min-w-0">
      <div className="flex min-h-9 items-center justify-between gap-3"><h2 className="text-[15px] font-semibold tracking-tight">{stage === undefined ? 'Next to close' : STAGES[stage]}<span className="ms-2 font-normal tabular-nums text-muted-foreground">{rows.length}</span></h2>{stage !== undefined && <Button size="xs" variant="ghost" onClick={() => setStage(undefined)}>Show all</Button>}</div>
      <ul className="mt-1">
        {rows.map((d) => (
          <li key={d.id} className="group/deal border-t first:border-0">
            <div className="flex items-center gap-3 py-2.5">
              <button type="button" aria-expanded={open === d.id} onClick={() => setOpen(open === d.id ? undefined : d.id)} className="flex min-w-0 flex-1 items-center gap-3 rounded-xl text-start outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <Avatar name={d.who} size="md" shape="square" /><span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium">{d.who}</span><span className="block truncate text-xs text-muted-foreground">{d.what}</span></span>
                <span className="hidden w-28 shrink-0 @xl/page:block"><span aria-hidden className="flex gap-1">{STAGES.map((s, i) => <span key={s} className={cn('h-1.5 flex-1 rounded-full transition-colors', i <= d.stage ? 'bg-primary' : 'bg-foreground/10')} />)}</span><span className="mt-1.5 block text-xs text-muted-foreground">{STAGES[d.stage]}</span></span>
                <span className="w-24 shrink-0 text-end"><span className="block text-sm font-semibold tabular-nums">{money(d.value)}</span><span className={cn('block text-xs', d.close < data.today ? 'font-medium text-destructive' : 'text-muted-foreground')}>{when(d)}</span></span>
              </button>
            </div>
            {open === d.id && <div className="mb-3 flex animate-in flex-wrap items-center justify-between gap-3 rounded-2xl bg-secondary p-3 ps-4"><p className="text-[13px]"><span className="text-muted-foreground">Next with {d.person}: </span>{d.next}</p><Button size="sm" shape="pill" onClick={() => forward(d)}>{d.stage + 1 < STAGES.length ? `Move to ${STAGES[d.stage + 1]!.toLowerCase()}` : 'Mark as won'}</Button></div>}
          </li>
        ))}
      </ul>
      {!rows.length && <p className="rounded-2xl bg-secondary px-4 py-8 text-center text-[13px] text-muted-foreground">{find ? 'Nothing matches your search.' : 'No open deals here.'}</p>}
    </section>
  );

  const home = (
    <div className="grid grid-cols-1 gap-4 @4xl/page:grid-cols-[1.45fr_1fr]">
      <section aria-label="Won this month" className="relative flex min-h-64 flex-col justify-between gap-6 rounded-[1.75rem] bg-[color-mix(in_oklab,var(--primary)_88%,black)] p-6 dark:bg-[color-mix(in_oklab,var(--primary)_74%,black)] text-white">
        <Cut><button type="button" aria-label="See all deals" onClick={() => go('deals')} className={cn(round, 'bg-foreground text-background')}><ArrowUpRightIcon className="size-5" /></button></Cut>
        <div><p className="text-sm font-medium">{bar === undefined || bar === won.length - 1 ? 'Won this month' : `Won in ${shownBar!.label}`}</p><p className="mt-1 text-5xl font-semibold tracking-tight tabular-nums @xl/page:text-6xl">{money(shownBar?.value ?? 0)}</p>{now && last && <p className="mt-2 text-sm text-white/90">{now.value >= last.value ? `${money(now.value - last.value)} more than in ${last.label}` : `${money(last.value - now.value)} to go to match ${last.label}`}</p>}</div>
        <div role="img" aria-label={won.map((w) => `${w.label} ${money(w.value)}`).join(', ')} onPointerLeave={() => setBar(undefined)} className="flex h-28 gap-1.5 @xl/page:gap-2.5">{won.map((w, i) => <span key={i} onPointerEnter={() => setBar(i)} className="flex min-w-0 flex-1 flex-col"><span className="relative flex-1"><span className={cn('absolute inset-x-0 bottom-0 min-h-2 rounded-[0.6rem] transition-[height,background-color] duration-(--dur-medium) ease-out', i === (bar ?? won.length - 1) ? 'bg-white' : 'bg-white/30')} style={{ height: `${(w.value / top) * 100}%` }} /></span><span className="mt-1.5 text-center text-[11px] text-white/90">{w.label.slice(0, 3)}</span></span>)}</div>
      </section>
      <section aria-label="Today" className="relative flex max-h-80 flex-col rounded-[1.75rem] bg-secondary p-5">
        <Cut><span className={cn(round, 'bg-primary text-sm font-semibold tabular-nums text-primary-foreground hover:scale-100')}>{left}<span className="sr-only"> left</span></span></Cut>
        <h2 className="text-[15px] font-semibold tracking-tight">Today</h2><p className="text-xs text-muted-foreground">{left ? `${plural(left, 'call and visit', 'calls and visits')} left` : 'All done'}</p>
        <ul className="-mx-2 mt-3 min-h-0 flex-1 overflow-y-auto">{tasks.map((t) => (
          <li key={t.id}><label className="flex cursor-pointer items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-background has-focus-visible:ring-2 has-focus-visible:ring-ring"><input type="checkbox" checked={t.done} onChange={(e) => { setTicked({ ...ticked, [t.id]: e.target.checked }); onAct?.({ kind: 'done', task: t.id, done: e.target.checked }); }} className="peer sr-only" /><span aria-hidden className="grid size-5 shrink-0 place-items-center rounded-full border-2 border-muted-foreground/40 text-transparent transition-colors peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground"><CheckIcon className="size-3" /></span><span className="min-w-0 flex-1 peer-checked:text-muted-foreground peer-checked:line-through"><span className="block truncate text-[13px] font-medium">{t.who}</span><span className="block truncate text-xs text-muted-foreground">{t.what}</span></span><span className="text-xs tabular-nums text-muted-foreground">{t.at}</span></label></li>
        ))}</ul>
      </section>
      <section aria-label="Stages" className="@4xl/page:col-span-2"><ul className="flex gap-1.5 @xl/page:gap-2">{stages.map((s, i) => (
        <li key={s.label} className="min-w-0 flex-1"><button type="button" aria-pressed={stage === i} onClick={() => setStage(stage === i ? undefined : i)} className="group/st relative flex h-36 w-full flex-col overflow-hidden rounded-[1.25rem] bg-secondary p-3 text-start outline-none focus-visible:ring-2 focus-visible:ring-ring @xl/page:p-4">
          {/* the fill is the share of the largest stage */}
          <span aria-hidden className={cn('absolute inset-x-0 bottom-0 rounded-t-[1rem] transition-[height,background-color] duration-(--dur-medium) ease-out', stage === i ? 'bg-primary/35' : 'bg-primary/12 group-hover/st:bg-primary/20')} style={{ height: `${Math.max(4, (s.value / high) * 52)}%` }} />
          <span className="relative block truncate text-xs font-medium text-foreground/80">{s.label}</span><span className="relative mt-0.5 flex items-baseline justify-between gap-2"><span className="truncate text-base font-semibold tracking-tight tabular-nums @xl/page:text-xl">{money(s.value)}</span><span className="text-xs tabular-nums text-foreground/80">{s.n}</span></span>
        </button></li>
      ))}</ul></section>
      <div className="@4xl/page:col-span-2">{list}</div>
    </div>
  );
  const people = (
    <ul className="grid gap-3 @xl/page:grid-cols-2 @4xl/page:grid-cols-3">{deals.map((d) => <li key={d.id} className="relative rounded-[1.5rem] bg-secondary p-4"><Cut r="1rem"><a href={`mailto:?subject=${encodeURIComponent(d.what)}`} aria-label={`Write to ${d.person}`} className={cn(round, 'size-9 bg-secondary')}><MailIcon className="size-4" /></a></Cut><Avatar name={d.person} size="md" /><p className="mt-3 text-sm font-medium">{d.person}</p><p className="text-xs text-muted-foreground">{d.who}</p></li>)}</ul>
  );

  return (
    <>
      <CutoutShell className={className} brand={{ mark: <svg aria-hidden viewBox="0 0 24 24" className="size-8 shrink-0"><rect width="24" height="24" rx="7.5" className="fill-white" /><path d="M7 15.5a5 5 0 0 1 10 0M7 10.500a5 5 0 0 1 10 0" fill="none" strokeWidth="2.400" strokeLinecap="round" className="stroke-[color:var(--frame)]" /></svg>, name: data.name }}
        nav={NAV.map((n) => (n.id === 'deals' ? { ...n, count: live.length } : n.id === 'offers' ? { ...n, count: stages[1]!.n } : n))} value={at} onChange={go}
        title={{ deals: 'Deals', people: 'People', offers: 'Offers' }[at] ?? `Hello, ${data.user.split(' ')[0]}`}
        note={at === 'people' ? `${plural(new Set(deals.map((d) => d.person)).size, 'person', 'people')} you sell to.` : week.length ? `${plural(week.length, 'deal')} worth ${money(sum(week.map((d) => d.value)))} should close this week.` : 'Nothing has to close this week.'}
        actions={<>
          <label className={cn('hidden h-10 w-52 items-center gap-2 rounded-full bg-white/10 px-3.5 text-[13px] focus-within:ring-2 focus-within:ring-white/70 @3xl/page:flex')}><SearchIcon className="size-4 text-white/75" /><input ref={search} value={find} onChange={(e) => { setFind(e.target.value); if (at === 'people') go('deals'); }} aria-label="Search deals" placeholder="Search deals" className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-white/75" /></label>
          <ThemeToggle className={cn('size-10 rounded-full', onFrame)} /><span className="grid size-10 place-items-center rounded-full bg-(--sheet) p-0.5"><Avatar name={data.user} size="sm" className="size-9" /></span>
        </>}
        foot={<div className="rounded-2xl bg-white/8 p-3.5"><p className="text-[13px] font-medium">Next call</p>{tasks.find((t) => !t.done) ? <><p className="mt-1 text-xs text-white/80">{tasks.find((t) => !t.done)!.at}, {tasks.find((t) => !t.done)!.who}</p><Button size="sm" shape="pill" className="mt-3 w-full bg-white text-[#0b1229] hover:bg-white/90" onClick={() => { const t = tasks.find((x) => !x.done)!; setTicked({ ...ticked, [t.id]: true }); onAct?.({ kind: 'done', task: t.id, done: true }); }}><CallIcon />Done</Button></> : <p className="mt-1 text-xs text-white/80">Nothing left for today.</p>}</div>}
      >
        {at === 'home' ? home : at === 'people' ? people : list}
      </CutoutShell>
      <Toaster />
    </>
  );
}

export function demoData(today: string): SalesHomeData {
  const deal = (id: number, who: string, person: string, what: string, value: number, stage: number, inDays: number, next: string): Deal => ({ id: `D-${id}`, who, person, what, value, stage, close: dayPlus(today, inDays), next });
  const month = (n: number) => { const d = new Date(`${today.slice(0, 7)}-01T00:00:00Z`); d.setUTCMonth(d.getUTCMonth() - n); return d.toLocaleDateString('en-GB', { month: 'long', timeZone: 'UTC' }); };
  return {
    name: 'Larkspur', user: 'Maya Iyer', today,
    won: [18.2, 21.4, 16.900, 24.100, 22.600, 27.800, 32.300, 38.400].map((v, i, all) => ({ label: month(all.length - 1 - i), value: v * 1e5 })),
    deals: [
      deal(412, 'Harbour House', 'Anil Mehta', 'Chairs for 3 restaurants', 640000, 3, 1, 'send the final contract for signing'),
      deal(398, 'Orbit Labs', 'Sana Kapoor', 'Office fit-out, 40 desks', 1280000, 2, 3, 'agree on delivery in two parts'),
      deal(405, 'Mint Cafe', 'Joel Dsouza', 'Tables and lamps', 215000, 1, -2, 'ask if the offer is clear'),
      deal(420, 'Blue Finch Hotel', 'Ritu Shah', 'Lobby furniture', 890000, 1, 6, 'show the fabric samples'),
      deal(417, 'Cedar School', 'Omar Khan', 'Library shelves', 460000, 2, 9, 'get the discount approved'),
      deal(431, 'Station Works', 'Priya Nair', 'Meeting rooms', 720000, 0, 14, 'visit and measure the rooms'),
      deal(433, 'Tamarind Kitchen', 'Dev Rao', 'Outdoor seating', 310000, 0, 18, 'send photos of the oak set'),
      deal(429, 'Paper Boat Books', 'Leena Roy', 'Reading corner', 145000, 3, 0, 'collect the signed order'),
    ],
    tasks: [
      { id: 't1', at: '09:30', who: 'Leena Roy', what: 'Collect the signed order', done: true }, { id: 't2', at: '11:00', who: 'Anil Mehta', what: 'Go through the contract' }, { id: 't3', at: '12:15', who: 'Joel Dsouza', what: 'Ask about the offer' }, { id: 't4', at: '15:00', who: 'Sana Kapoor', what: 'Visit, floor plan' }, { id: 't5', at: '16:30', who: 'Ritu Shah', what: 'Show fabric samples' },
    ],
  };
}

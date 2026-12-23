'use client';

import * as React from 'react';
import { dayGap as between, dayPlus as plus, formatDay as say, plural as count } from '@/components/ui/format';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { WorkScreen, type WorkNeed, type WorkRow, type WorkView } from '@/components/ui/work-screen';
import { cn } from '@/lib/utils';

// Every date is yyyy-mm-dd.
export interface Person { id: string; name: string; team: string }
/** Days away, both ends included. `asked` while it waits for a yes. */
export interface Leave { id: string; person: string; kind: string; from: string; to: string; asked?: boolean }
/** Someone who came late, or did not come and sent no word. Only the exceptions, not everyone every day. */
export interface Miss { id: string; person: string; day: string; at?: string }
/** Something with an end: a contract, a probation, a work permit. */
export interface Paper { id: string; person: string; what: string; until: string }
/** `people` is how many are in interviews. */
export interface Role { id: string; title: string; team: string; since: string; people: number }
export interface Staff { people: Person[]; leave: Leave[]; misses: Miss[]; papers: Paper[]; roles: Role[] }
export type Act = 'approve' | 'refuse' | 'call' | 'renew';

const DAYS = 14;
const weekend = (day: string) => new Date(day).getUTCDay() === 0;
const on = (l: Leave, day: string) => l.from <= day && l.to >= day;

/** The day in this leave when the fewest of the same team are left, counting it as approved. Other requests are not counted. */
export function thinnest(l: Leave, staff: Pick<Staff, 'people' | 'leave'>) {
  const team = staff.people.find((p) => p.id === l.person)?.team, ids = new Set(staff.people.filter((p) => p.team === team).map((p) => p.id));
  let worst = { day: l.from, left: Infinity, of: ids.size };
  for (let day = l.from; day <= l.to; day = plus(day, 1)) {
    if (weekend(day)) continue;
    const away = new Set(staff.leave.filter((x) => !x.asked && ids.has(x.person) && on(x, day)).map((x) => x.person)).add(l.person);
    if (ids.size - away.size < worst.left) worst = { day, left: ids.size - away.size, of: ids.size };
  }
  return worst;
}

// Demo data: 36 people at a furniture maker over New Year. Swap it for your own.
const TODAY = '2026-12-24';
const DEMO: Staff = (() => {
  const teams = [['Workshop', 12], ['Stitching', 6], ['Sales', 7], ['Office', 6], ['Drivers', 5]] as const, day = (n: number) => plus(TODAY, n);
  const names = ['Asha Kulkarni', 'Ravi Shah', 'Zoya Khan', 'Joel Dsouza', 'Meera Iyer', 'Kabir Rao', 'Nisha Patil', 'Omkar Jadhav', 'Tara Menon', 'Farid Ansari', 'Leela Nair', 'Sameer Joshi', 'Pooja Desai', 'Vikram Singh', 'Anita Pawar', 'Dev Gupta', 'Rhea Thomas', 'Imran Sheikh', 'Sunita More', 'Arjun Reddy', 'Kavya Shetty', 'Manoj Kale', 'Priya Bose', 'Yusuf Ali', 'Gauri Naik', 'Rohan Mehta', 'Divya Pillai', 'Akash Verma', 'Salma Qureshi', 'Nikhil Gore', 'Isha Kapoor', 'Tushar Bhat', 'Maya Fernandes', 'Harsh Vora', 'Anjali Sathe', 'Karan Malik'];
  const people = teams.flatMap(([team, n]) => Array.from({ length: n }, () => team)).map((team, i) => ({ id: `E-${101 + i}`, name: names[i]!, team }));
  const away = [[2, 'Holiday', -2, 4], [7, 'Sick', -1, 0], [13, 'Holiday', 5, 9], [15, 'Wedding', 1, 9], [20, 'Holiday', 7, 12], [23, 'Sick', 0, 0], [27, 'Holiday', 6, 8], [32, 'Family', 0, 2], [12, 'Holiday', 6, 10, 1], [16, 'Holiday', 7, 8, 1], [5, 'Holiday', 8, 11, 1], [22, 'Family', 4, 4, 1], [34, 'Holiday', 18, 24, 1]] as const;
  const misses = [[9, 0], [30, 0], [4, 0, '09:52'], [18, 0, '09:41'], [9, -1, '10:05'], [25, -1, '09:38'], [11, -2], [18, -3, '09:47'], [4, -3, '09:35'], [30, -3, '10:20'], [21, -5, '09:44'], [9, -6, '09:58'], [18, -7, '09:50'], [35, -8], [28, -9, '09:33'], [4, -10, '09:49'], [18, -10, '09:42'], [6, -12, '10:11'], [33, -13, '09:36']] as const;
  const papers = [[11, 'Probation', 3], [24, 'Contract', -4], [31, 'Driving licence', 9], [19, 'Contract', 18], [33, 'Probation', 26], [8, 'Contract', 41], [28, 'Contract', 63], [35, 'Driving licence', 80]] as const;
  const roles = [['Carpenter', 'Workshop', 52, 2], ['Showroom sales', 'Sales', 19, 5], ['Accountant', 'Office', 33, 1], ['Driver, night', 'Drivers', 71, 0]] as const;
  return {
    people,
    leave: away.map(([p, kind, a, b, asked], i) => ({ id: `L-${220 + i}`, person: people[p]!.id, kind, from: day(a), to: day(b), asked: !!asked })),
    misses: misses.map(([p, n, at], i) => ({ id: `M-${90 - i}`, person: people[p]!.id, day: day(n), at })),
    papers: papers.map(([p, what, n], i) => ({ id: `P-${40 + i}`, person: people[p]!.id, what, until: day(n) })),
    roles: roles.map(([title, team, ago, n], i) => ({ id: `R-${12 + i}`, title, team, since: day(-ago), people: n })),
  };
})();

/** Who is away in the next two weeks, one line each. Dashed is asked for but not decided. Pick a day to see who is missing. */
function Planner({ leave, days, left, name, size, picked, onPick, onOpen }: { leave: Leave[]; days: string[]; /** How many are here each day. */ left: number[]; name: (id: string) => Person; size: number; picked?: string; onPick: (key?: string) => void; onOpen: (id: string) => void }) {
  const low = Math.min(...left.filter((_, i) => !weekend(days[i]!)));
  const grid = 'grid grid-cols-[repeat(14,minmax(0,1fr))]';
  return (
    <div className="text-xs text-muted-foreground tabular-nums">
      <div className="grid gap-x-4 @3xl/page:grid-cols-[9rem_minmax(0,1fr)]">
        <span className="self-end pb-1 @max-3xl/page:hidden">Here of {size}</span>
        <div className={grid}>
          {days.map((d, i) => (
            <button key={d} type="button" disabled={weekend(d)} aria-pressed={picked === d} aria-label={`${say(d, { weekday: 'long', day: 'numeric', month: 'long' })}, ${weekend(d) ? 'closed' : `${left[i]} here`}`} onClick={() => onPick(picked === d ? undefined : d)}
              className="rounded-md px-0.5 pb-1 pt-1.5 text-center outline-none transition-colors enabled:hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60 aria-pressed:bg-accent aria-pressed:text-accent-foreground">
              <span className="block leading-tight">{i ? say(d, { weekday: 'narrow' }) : <><span className="@max-3xl/page:hidden">Today</span><span className="font-semibold text-primary @3xl/page:hidden">{say(d, { weekday: 'narrow' })}</span></>}</span><span className="block text-sm font-medium text-foreground">{Number(d.slice(8))}</span>
              <span className={cn('mt-0.5 block', !weekend(d) && left[i] === low && 'font-semibold text-destructive')}>{weekend(d) ? '–' : left[i]}</span>
            </button>
          ))}
        </div>
      </div>
      <ul className="mt-1 border-t pt-2">
        {leave.map((l) => {
          const a = Math.max(0, days.indexOf(l.from)), b = l.to > days[DAYS - 1]! ? DAYS - 1 : days.indexOf(l.to), who = name(l.person);
          return (
            <li key={l.id} className="grid items-center gap-x-4 py-1 @3xl/page:grid-cols-[9rem_minmax(0,1fr)]">
              <span className="truncate text-sm text-foreground">{who.name} <span className="text-xs text-muted-foreground @3xl/page:hidden">{who.team}</span></span>
              <span className={cn(grid, 'relative h-7')}>
                {days.map((d, i) => <span key={d} aria-hidden style={{ gridColumn: i + 1, gridRow: 1 }} className={cn('h-full border-s first:border-s-0', weekend(d) && 'bg-muted', picked === d && 'bg-accent')} />)}
                <button type="button" onClick={() => onOpen(l.id)} style={{ gridColumn: `${a + 1} / ${b + 2}`, gridRow: 1 }} aria-label={`${who.name}, ${l.kind}, ${say(l.from)} to ${say(l.to)}${l.asked ? ', waiting for a yes' : ''}`}
                  className={cn('z-1 my-0.5 min-w-0 overflow-hidden rounded-md px-1.5 text-start font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring', l.from < days[0]! && 'rounded-s-none', l.to > days[DAYS - 1]! && 'rounded-e-none', l.asked ? 'border-[1.5px] border-dashed border-primary bg-background text-accent-foreground hover:bg-accent' : 'bg-[color-mix(in_oklab,var(--primary)_15%,var(--background))] text-foreground hover:bg-[color-mix(in_oklab,var(--primary)_25%,var(--background))]')}>
                  <span className={cn('block truncate', b === a && '@max-3xl/page:sr-only')}>{l.kind}</span>
                </button>
              </span>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1"><span className="flex items-center gap-2"><span className="h-3 w-5 rounded-[3px] bg-primary/20" />Away</span><span className="flex items-center gap-2"><span className="h-3 w-5 rounded-[3px] border-[1.5px] border-dashed border-primary" />Asked for, not decided</span></p>
    </div>
  );
}

/**
 * The first screen for whoever looks after people. Wants people, leave, late days, papers with an end and open roles, and works out who is here, which leave leaves a team thin and what runs out.
 * `onAct` is called when leave is decided, someone was called or a paper renewed; give back new `staff` when it is saved.
 */
export default function HrOverview({ staff = DEMO, today = TODAY, atLeast = 0.6, onAct }: { staff?: Staff; today?: string; /** The share of a team that has to be here. */ atLeast?: number; onAct?: (act: Act, id: string) => void }) {
  const [team, setTeam] = React.useState('all');
  const [did, setDid] = React.useState<Record<string, Act>>({});
  React.useEffect(() => setDid((d) => Object.fromEntries(Object.entries(d).filter(([, a]) => a === 'call'))), [staff]); // new data shows the rest by itself

  const teams = [...new Set(staff.people.map((p) => p.team))], people = staff.people.filter((p) => team === 'all' || p.team === team), by = new Map(staff.people.map((p) => [p.id, p])), name = (id: string) => by.get(id) ?? { id, name: id, team: '' };
  const ours = <T extends { person: string }>(xs: readonly T[]) => xs.filter((x) => team === 'all' || name(x.person).team === team);
  const allLeave = staff.leave.filter((l) => did[l.id] !== 'refuse').map((l) => (did[l.id] === 'approve' ? { ...l, asked: false } : l)), leave = ours(allLeave);
  const days = Array.from({ length: DAYS }, (_, i) => plus(today, i)), ahead = leave.filter((l) => l.to >= today && l.from <= days[DAYS - 1]!).sort((a, b) => (a.from < b.from ? -1 : a.from > b.from ? 1 : 0));
  const awayOn = (day: string) => new Set(leave.filter((l) => !l.asked && on(l, day)).map((l) => l.person)), away = awayOn(today), misses = ours(staff.misses), silent = misses.filter((m) => m.day === today && !m.at), here = people.length - away.size - silent.length;
  // if every request got a yes: the day the fewest are left
  const left = days.map((d) => people.length - awayOn(d).size - (d === today ? silent.length : 0)), ifYes = (d: string) => people.length - new Set(leave.filter((l) => on(l, d)).map((l) => l.person)).size;
  const open = days.slice(1).filter((d) => !weekend(d)), worst = open.reduce((a, d) => (ifYes(d) < ifYes(a) ? d : a), open[0]!);
  const asked = leave.filter((l) => l.asked).map((l) => { const t = thinnest(l, { people: staff.people, leave: allLeave }); return { ...l, t, thin: t.left < Math.ceil(t.of * atLeast) }; }).sort((a, b) => (a.from < b.from ? -1 : 1)), thin = asked.filter((l) => l.thin);
  const back = Array.from({ length: DAYS }, (_, i) => plus(today, i - DAYS + 1)).filter((d) => !weekend(d)), missed = misses.filter((m) => m.day >= back[0]! && m.day <= today), often = [...new Set(missed.map((m) => m.person))].map((p) => ({ p, n: missed.filter((m) => m.person === p).length })).sort((a, b) => b.n - a.n)[0];
  const papers = ours(staff.papers).filter((p) => did[p.id] !== 'renew').map((p) => ({ ...p, in: between(today, p.until) })).sort((a, b) => a.in - b.in), ended = papers.filter((p) => p.in < 0), soon = papers.filter((p) => p.in <= 14);
  const spans = [['Ended', -1], ['Within 2 weeks', 14], ['Within a month', 30], ['Within 2 months', 60], ['Later', Infinity]] as const, spanOf = (n: number) => spans.find(([, to]) => n <= to)![0];
  const roles = staff.roles.filter((r) => team === 'all' || r.team === team).map((r) => ({ ...r, open: between(r.since, today) })).sort((a, b) => b.open - a.open), long = roles.filter((r) => r.open > 45);

  const length = (l: Leave) => between(l.from, l.to) + 1, range = (l: Leave) => (l.from === l.to ? say(l.from) : `${say(l.from)} to ${say(l.to)}`);
  const cover = (l: (typeof asked)[number]) => `${l.t.left} of ${l.t.of} left on ${say(l.t.day)}`;
  const yes = (l: Leave) => ({ kind: 'approve', label: 'Approve', done: `${name(l.person).name} can take ${range(l)}` });
  const leaveRow = (l: Leave): WorkRow => { const a = asked.find((x) => x.id === l.id); return { id: l.id, group: days.filter((d) => on(l, d)), name: name(l.person).name, more: `${l.kind}, ${name(l.person).team}`, when: range(l), whenAt: Date.parse(l.from), state: a ? (a.thin ? cover(a) : 'Team has cover') : 'Approved', tone: a ? (a.thin ? 'bad' : 'warn') : 'good', value: count(length(l), 'day'), n: length(l), facts: [['Kind', l.kind], ['Days', range(l)], ['Team', name(l.person).team], ...(a ? [['On the thinnest day', cover(a)] as [string, string]] : [])], act: a ? yes(l) : undefined }; };

  const views: WorkView[] = [
    {
      id: 'here', label: 'Here today', list: 'Away in two weeks', value: `${here} of ${people.length}`, note: silent.length ? `${silent.length} without a word` : `${away.size} away`, tone: silent.length ? 'bad' : 'plain', heads: ['Name', 'Days', 'Status', 'How long'], none: 'Nobody is away in the next two weeks.',
      says: ifYes(worst) === people.length ? 'Everyone is here for the next two weeks.' : asked.some((l) => on(l, worst)) ? `Say yes to everyone and ${ifYes(worst)} of ${people.length} are left on ${say(worst, { weekday: 'long', day: 'numeric', month: 'long' })}.` : `The thinnest day is ${say(worst, { weekday: 'long', day: 'numeric', month: 'long' })}, with ${ifYes(worst)} of ${people.length} here.`,
      columns: ahead.length ? days.map((d) => ({ key: d, label: say(d), full: say(d, { weekday: 'long', day: 'numeric', month: 'short' }), value: awayOn(d).size })) : [], rows: ahead.map(leaveRow), chart: (at) => <Planner leave={ahead} days={days} left={left} name={name} size={people.length} {...at} />,
    },
    {
      id: 'leave', label: 'Leave to decide', value: String(asked.length), note: thin.length ? `${thin.length} would leave a team thin` : asked.length ? 'Every team has cover' : 'Nothing waiting', tone: thin.length ? 'bad' : 'good', heads: ['Name', 'Days', 'Cover', 'How long'], none: 'No request is waiting.',
      says: thin.length ? `If ${name(thin[0]!.person).name} goes, ${name(thin[0]!.person).team} has ${thin[0]!.t.left} of ${thin[0]!.t.of} people on ${say(thin[0]!.t.day)}.` : asked.length ? 'You can say yes to every request and still have cover.' : 'No request is waiting.',
      columns: asked.length ? asked.map((l) => ({ key: l.id, label: name(l.person).name, full: `${name(l.person).name}, ${name(l.person).team}`, value: Math.round((l.t.left / l.t.of) * 100), mark: Math.round(atLeast * 100), tone: l.thin ? 'bad' : 'plain' })) : [], unit: '%', mark: 'Has to be here',
      rows: asked.map((l) => ({ ...leaveRow(l), group: l.id })),
    },
    {
      id: 'late', label: 'Late or missing', value: String(missed.length), note: 'Last 2 weeks', tone: 'plain', down: true, heads: ['Name', 'Day', 'What', 'Came at'], none: 'Everyone was on time for two weeks.',
      says: often && often.n > 1 ? `${name(often.p).name} was late or missing ${often.n} times in two weeks, more than anyone.` : missed.length ? 'Nobody was late more than once.' : 'Everyone was on time for two weeks.',
      columns: missed.length ? back.map((d) => ({ key: d, label: say(d, { weekday: 'short', day: 'numeric' }), full: say(d, { weekday: 'long', day: 'numeric', month: 'short' }), value: missed.filter((m) => m.day === d).length })) : [],
      rows: missed.map((m) => ({ id: m.id, group: m.day, name: name(m.person).name, more: `${m.person}, ${name(m.person).team}`, when: say(m.day), whenAt: Date.parse(m.day), state: m.at ? 'Late' : did[m.id] ? 'Called today' : 'Did not come', tone: m.at ? 'warn' : did[m.id] ? 'plain' : 'bad', value: m.at ?? '–', n: m.at ? Number(m.at.replace(':', '')) : 0, facts: [['Day', say(m.day)], ['Came at', m.at ?? 'Did not come'], ['Team', name(m.person).team], ['In two weeks', count(missed.filter((x) => x.person === m.person).length, 'time')]], act: m.day === today && !m.at && !did[m.id] ? { kind: 'call', label: 'Mark as called', done: `Called ${name(m.person).name}` } : undefined })),
    },
    {
      id: 'papers', label: 'Papers ending', value: String(soon.length), note: ended.length ? `${ended.length} already ended` : 'In the next 2 weeks', tone: ended.length ? 'bad' : 'plain', list: 'All papers', heads: ['Name', 'Until', 'Status', 'Paper'], none: 'Nothing with an end date.',
      says: ended.length ? `${name(ended[0]!.person).name} has worked without a valid ${ended[0]!.what.toLowerCase()} for ${count(-ended[0]!.in, 'day')}.` : papers[0] ? `Next is ${name(papers[0].person).name}: ${papers[0].what.toLowerCase()}, until ${say(papers[0].until)}.` : 'Nothing with an end date.',
      columns: papers.length ? spans.map(([key], i) => ({ key, label: key, full: key, value: papers.filter((p) => spanOf(p.in) === key).length, tone: !i ? 'bad' : i === 1 ? 'warn' : 'plain' })) : [],
      rows: papers.map((p) => ({ id: p.id, group: spanOf(p.in), name: name(p.person).name, more: `${p.person}, ${name(p.person).team}`, when: say(p.until), whenAt: Date.parse(p.until), state: p.in < 0 ? `Ended ${count(-p.in, 'day')} ago` : p.in ? `In ${count(p.in, 'day')}` : 'Ends today', tone: p.in < 0 ? 'bad' : p.in <= 14 ? 'warn' : 'plain', value: p.what, n: p.in, facts: [['Paper', p.what], ['Until', say(p.until)], ['Team', name(p.person).team]], act: { kind: 'renew', label: p.what === 'Probation' ? 'Confirm the job' : 'Mark as renewed', done: `${p.what} of ${name(p.person).name} is done` } })),
    },
    {
      id: 'roles', label: 'Open roles', value: String(roles.length), note: long.length ? `${long.length} open over 45 days` : 'None open for long', tone: long.length ? 'bad' : 'plain', unit: ' days', down: true, heads: ['Role', 'Open since', 'Status', 'In interviews'], none: 'No role is open.',
      says: roles[0] ? `${roles[0].title} has been open for ${count(roles[0].open, 'day')}, with ${roles[0].people ? count(roles[0].people, 'person', 'people') : 'nobody'} in interviews.` : 'No role is open.', columns: roles.map((r) => ({ key: r.id, label: r.title, full: r.title, value: r.open, tone: r.open > 45 ? 'bad' : 'plain' })),
      rows: roles.map((r) => ({ id: r.id, group: r.id, name: r.title, more: r.team, when: say(r.since), whenAt: Date.parse(r.since), state: r.people ? 'Talking to people' : 'Nobody yet', tone: r.people ? 'good' : 'warn', value: String(r.people), n: r.people, facts: [['Team', r.team], ['Open for', count(r.open, 'day')], ['In interviews', String(r.people)]] })),
    },
  ];
  const needs: WorkNeed[] = [
    { name: 'Did not come', view: 'late', items: silent.filter((m) => !did[m.id]).map((m) => ({ id: m.id, title: name(m.person).name, more: `${name(m.person).team}, no word yet`, act: { kind: 'call', label: 'Called', done: `Called ${name(m.person).name}` } })) },
    { name: 'Leave', view: 'leave', items: asked.map((l) => ({ id: l.id, title: name(l.person).name, more: `${range(l)}, ${l.thin ? `${l.t.left} of ${l.t.of} left` : 'has cover'}`, act: yes(l), no: { kind: 'refuse', label: 'Say no', done: `Told ${name(l.person).name} no` } })) },
    { name: 'Renew', view: 'papers', items: soon.map((p) => ({ id: p.id, title: name(p.person).name, more: `${p.what}, ${p.in < 0 ? `ended ${say(p.until)}` : `until ${say(p.until)}`}`, act: { kind: 'renew', label: p.what === 'Probation' ? 'Confirm' : 'Renewed', done: `${p.what} of ${name(p.person).name} is done` } })) },
  ];

  return (
    <WorkScreen
      title={say(today, { weekday: 'long', day: 'numeric', month: 'long' })} views={views} needs={needs} file={today}
      onAct={(kind, id) => { setDid((d) => ({ ...d, [id]: kind as Act })); onAct?.(kind as Act, id); }}
      tools={teams.length > 1 && (
        <Select value={team} onValueChange={setTeam}>
          <SelectTrigger aria-label="Team" className="h-8 w-auto gap-1.5 border-transparent bg-transparent px-2 text-[13px] font-medium shadow-none hover:bg-secondary"><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value="all">All teams</SelectItem>{teams.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
        </Select>
      )}
    />
  );
}

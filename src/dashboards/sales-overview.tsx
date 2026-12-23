'use client';

import * as React from 'react';
import { dayGap as between, dayPlus as plus, formatCurrency, formatDay as say, plural as count } from '@/components/ui/format';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { WorkScreen, type WorkColumn, type WorkNeed, type WorkRow, type WorkView } from '@/components/ui/work-screen';
import { cn } from '@/lib/utils';

// Every date is yyyy-mm-dd, every amount is in rupees.
export type Stage = 'new' | 'talking' | 'quote' | 'agreed' | 'won' | 'lost';
export interface Deal {
  id: string; company: string; what: string; owner: string; amount: number; stage: Stage;
  /** The day it reached this stage: the day of the quote, the win or the loss. */
  since: string;
  /** The last day anyone spoke with them. */
  spoke: string;
  /** The day of the next call or visit, if there is one. */
  next?: string;
  /** Why it was lost. */
  why?: string;
}
export type Act = 'called' | 'chased' | 'planned';

const OPEN = [['new', 'New'], ['talking', 'Talking'], ['quote', 'Quote sent'], ['agreed', 'Agreed']] as const;
const stageName = Object.fromEntries(OPEN) as Record<Stage, string>;
const short = (n: number) => formatCurrency(n, { compact: true });
const sum = (xs: readonly { amount: number }[]) => xs.reduce((a, x) => a + x.amount, 0);

/** Nobody has spoken with them for two weeks and no call is planned. */
export const isQuiet = (d: Deal, today: string, days = 14) => !d.next && between(d.spoke, today) >= days;

// Demo data: a furniture maker selling to offices, schools and hotels. Swap it for your own deals.
const TODAY = '2026-12-24';
const DEMO: Deal[] = (() => {
  const team = ['Asha', 'Joel', 'Zoya'], day = (n: number) => plus(TODAY, n);
  const open = [
    ['Cedar Hotels', '80 bedside tables', 1_240_000, 'agreed', -3, -1, 1], ['Lotus School', 'Library, two floors', 860_000, 'agreed', -9, -2, 0], ['Peak Dental', 'Waiting room', 310_000, 'agreed', -6, -6, 4],
    ['Orbit Labs', '64 standing desks', 1_480_000, 'quote', -11, -9], ['Summit Coworking', 'Third floor', 940_000, 'quote', -4, -4, 0], ['Harbour House', 'Dining hall chairs', 520_000, 'quote', -23, -19], ['Mint Cafe', 'Second cafe', 280_000, 'quote', -2, -2, 5], ['Pearl Salon', '14 styling chairs', 390_000, 'quote', -9, -8],
    ['Fernway Homes', 'Show flat', 1_120_000, 'talking', -14, -3, -1], ['Delta Gym', 'Lockers and benches', 460_000, 'talking', -26, -21], ['Kite Studio', 'Drafting tables', 340_000, 'talking', -8, -5, 2], ['Mango Books', 'Shelving, 3 shops', 710_000, 'talking', -12, -1, 0], ['Sage Clinic', 'Reception desk', 190_000, 'talking', -33, -28], ['Blue Door Rentals', '30 sofa beds', 980_000, 'talking', -5, -5, 6],
    ['Northside Bank', 'Two branches', 1_650_000, 'new', -1, -1, 1], ['Willow Court', 'Lobby seating', 420_000, 'new', -17, -17], ['Little Oaks', 'Classroom sets', 560_000, 'new', -3, -3, 3], ['Atlas Travel', 'Front office', 230_000, 'new', -2, -2, 0],
  ] as const;
  const done = [['won', 3], ['won', 5], ['lost', 6, 'Price'], ['won', 8], ['won', 12], ['lost', 14, 'No answer'], ['won', 15], ['won', 18], ['lost', 20, 'Price'], ['won', 22], ['won', 26], ['won', 27], ['lost', 29, 'Delivery time'], ['won', 33], ['won', 35], ['lost', 37, 'Chose another'], ['won', 40], ['won', 44], ['won', 47], ['lost', 49, 'Price'], ['won', 51], ['lost', 58, 'No answer'], ['lost', 66, 'Price'], ['lost', 71, 'Chose another'], ['lost', 80, 'Delivery time']] as const;
  return [
    ...open.map(([company, what, amount, stage, since, spoke, next], i): Deal => ({ id: `D-${410 + i}`, company, what, amount, stage, since: day(since), spoke: day(spoke), next: next === undefined ? undefined : day(next), owner: team[i % 3]! })),
    ...done.map(([stage, ago, why], i): Deal => ({ id: `D-${380 - i}`, company: open[(i * 7 + 3) % open.length]![0], what: ['Desks', 'Chairs', 'Shelving', 'Sofas'][i % 4]!, amount: 180_000 + ((i * 53) % 17) * 42_000, stage, since: day(-ago), spoke: day(-ago), why, owner: team[(i * 2) % 3]! })),
  ];
})();

/** Every open deal as a block, as wide as its amount, on the stage it has reached. The quiet ones are marked. */
function Stages({ deals, today, picked, onPick, onOpen }: { deals: Deal[]; today: string; picked?: string; onPick: (key?: string) => void; onOpen: (id: string) => void }) {
  const widest = Math.max(1, ...OPEN.map(([k]) => sum(deals.filter((d) => d.stage === k))));
  return (
    <div>
      <ul className="grid gap-5 @3xl/page:gap-3">
        {OPEN.map(([key, name]) => {
          const mine = deals.filter((d) => d.stage === key).sort((a, b) => b.amount - a.amount);
          return (
            <li key={key} className={cn('grid gap-x-5 gap-y-1.5 transition-opacity @3xl/page:grid-cols-[7.5rem_minmax(0,1fr)] @3xl/page:items-center', picked && picked !== key && 'opacity-45')}>
              <button type="button" aria-pressed={picked === key} onClick={() => onPick(picked === key ? undefined : key)} className="flex items-baseline gap-2 rounded-md text-start outline-none hover:text-primary focus-visible:ring-2 focus-visible:ring-ring @3xl/page:block">
                <span className="text-sm font-medium">{name}</span>
                <span className="block text-xs text-muted-foreground tabular-nums">{count(mine.length, 'deal')}, {short(sum(mine))}</span>
              </button>
              <div className="flex gap-0.5" style={{ width: `${(sum(mine) / widest) * 100}%` }}>
                {mine.map((d) => {
                  const quiet = isQuiet(d, today);
                  return (
                    <button key={d.id} type="button" onClick={() => onOpen(d.id)} title={`${d.company}, ${short(d.amount)}${quiet ? ', gone quiet' : ''}`} aria-label={`${d.company}, ${short(d.amount)}${quiet ? ', gone quiet' : ''}`} style={{ flexGrow: d.amount }}
                      className={cn('@container/deal h-13 min-w-0 basis-0 overflow-hidden px-2 text-start text-xs outline-none transition-colors duration-(--dur-fast) first:rounded-s-lg last:rounded-e-lg focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring', quiet ? 'bg-warning/25 hover:bg-warning/40' : 'bg-primary/12 hover:bg-primary/22')}>
                      <span className="hidden truncate font-medium @[3.25rem]/deal:block">{d.company}</span>
                      <span className="hidden items-center gap-1.5 truncate tabular-nums @[3.25rem]/deal:flex">{quiet && <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-warning" />}{short(d.amount)}</span>
                      {quiet && <span aria-hidden className="mx-auto block size-1.5 rounded-full bg-warning @[3.25rem]/deal:hidden" />}
                    </button>
                  );
                })}
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted-foreground"><span className="flex items-center gap-2"><span className="size-2.5 rounded-[3px] bg-primary/25" />A deal, as wide as its amount</span><span className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-warning" />Two weeks without a word</span></p>
    </div>
  );
}

/**
 * The first screen for whoever sells. Wants your deals as plain rows and works out who to call, which quotes to chase and what has gone quiet.
 * `onAct` is called when someone was called, a quote was chased or a call was planned; give back new `deals` when it is saved.
 */
export default function SalesOverview({ deals = DEMO, today = TODAY, target = 4_500_000, onAct }: { deals?: Deal[]; today?: string; /** What you want to win this month. 0 for none. */ target?: number; onAct?: (act: Act, id: string) => void }) {
  const [owner, setOwner] = React.useState('all');
  const [did, setDid] = React.useState<Record<string, Act>>({});
  React.useEffect(() => setDid({}), [deals]);

  const owners = [...new Set(deals.map((d) => d.owner))].sort();
  const mine = deals.filter((d) => owner === 'all' || d.owner === owner).map((d): Deal => (did[d.id] === 'planned' ? { ...d, next: plus(today, 1) } : did[d.id] ? { ...d, spoke: today, next: undefined } : d));
  const open = mine.filter((d) => d.stage !== 'won' && d.stage !== 'lost'), quiet = open.filter((d) => isQuiet(d, today)).sort((a, b) => b.amount - a.amount);
  const due = open.filter((d) => d.next && d.next <= today).sort((a, b) => (a.next! < b.next! ? -1 : 1)), over = due.filter((d) => d.next! < today);
  const quotes = open.filter((d) => d.stage === 'quote').sort((a, b) => (a.since < b.since ? -1 : 1)), old = quotes.filter((d) => between(d.since, today) > 7);
  const chase = quotes.filter((d) => !d.next && between(d.spoke, today) >= 7);

  // this month against the same days of the month before
  const first = `${today.slice(0, 8)}01`, lastEnd = plus(first, -1), wasFirst = `${lastEnd.slice(0, 8)}01`, days = between(first, plus(`${plus(first, 31).slice(0, 8)}01`, -1)) + 1;
  const won = mine.filter((d) => d.stage === 'won'), wins = won.filter((d) => d.since >= first && d.since <= today), wonSum = sum(wins), before = sum(won.filter((d) => d.since >= wasFirst && d.since <= plus(wasFirst, between(first, today)) && d.since <= lastEnd));
  const gap = target - wonSum, ours = owner === 'all' && target > 0;
  const byDay = Array.from({ length: days }, (_, i): WorkColumn => { const d = plus(first, i), was = plus(wasFirst, i); return { key: d, label: String(i + 1), full: say(d, { weekday: 'short', day: 'numeric', month: 'short' }), value: sum(won.filter((x) => x.since === d)), mark: was > lastEnd ? undefined : sum(won.filter((x) => x.since === was)), quiet: d > today }; });
  const lost = mine.filter((d) => d.stage === 'lost' && between(d.since, today) <= 90), reasons = [...new Set(lost.map((d) => d.why ?? 'Not noted'))].map((why) => ({ why, all: lost.filter((d) => (d.why ?? 'Not noted') === why) })).sort((a, b) => sum(b.all) - sum(a.all));

  const facts = (d: Deal): WorkRow['facts'] => [['For', d.what], ['Stage', stageName[d.stage] ?? (d.stage === 'won' ? 'Won' : 'Lost')], ['Since', say(d.since)], ['Last spoke', say(d.spoke)], ['Next', d.next ? say(d.next) : 'Nothing planned'], ['With', d.owner]];
  const nextAct = (d: Deal): WorkRow['act'] => (did[d.id] ? undefined : d.next && d.next <= today ? { kind: 'called', label: 'Mark as called', done: `Called ${d.company}` } : !d.next ? { kind: 'planned', label: 'Plan a call for tomorrow', done: `Call with ${d.company} planned for tomorrow` } : undefined);
  const row = (d: Deal, rest: Pick<WorkRow, 'group' | 'when' | 'whenAt' | 'state' | 'tone'>): WorkRow => ({ id: d.id, name: d.company, more: `${d.what}, ${d.owner}`, value: formatCurrency(d.amount), n: d.amount, facts: facts(d), act: d.stage === 'won' || d.stage === 'lost' ? undefined : nextAct(d), ...rest });
  const ago = (day: string) => { const n = between(day, today); return n ? `${count(n, 'day')} ago` : 'Today'; };
  const ages = [['Up to 3 days', 0, 3], ['4 to 7 days', 4, 7], ['8 to 14 days', 8, 14], ['15 to 30 days', 15, 30], ['Over 30 days', 31, Infinity]] as const;
  const ageOf = (d: Deal) => ages.find(([, , to]) => between(d.since, today) <= to)![0];
  const callOf = (d: Deal) => (!d.next ? 'none' : d.next < today ? 'late' : d.next > plus(today, 6) ? 'later' : d.next);

  const views: WorkView[] = [
    {
      id: 'open', label: 'Open deals', value: short(sum(open)), note: quiet.length ? `${quiet.length} gone quiet` : 'All of them moving', tone: quiet.length ? 'bad' : 'good', money: true, down: true, heads: ['Company', 'Last spoke', 'Stage', 'Amount'], none: 'No open deals.',
      says: quiet.length ? `${short(sum(quiet))} sits in ${count(quiet.length, 'deal')} nobody has talked to for two weeks.` : `${count(open.length, 'deal')} open, and somebody is talking to each of them.`,
      columns: open.length ? OPEN.map(([key, name]) => ({ key, label: name, full: name, value: sum(open.filter((d) => d.stage === key)) })) : [],
      rows: open.map((d) => row(d, { group: d.stage, when: ago(d.spoke), whenAt: Date.parse(d.spoke), state: isQuiet(d, today) ? `${stageName[d.stage]}, quiet` : stageName[d.stage], tone: isQuiet(d, today) ? 'warn' : d.stage === 'agreed' ? 'good' : 'plain' })),
      chart: (at) => <Stages deals={open} today={today} {...at} />,
    },
    {
      id: 'calls', label: 'Calls to make', value: String(due.length), note: over.length ? `${over.length} should be done` : due.length ? 'All for today' : 'None today', tone: over.length ? 'bad' : 'good', heads: ['Company', 'Next call', 'Stage', 'Amount'], none: 'No open deals.',
      says: due.length ? `Call ${due[0]!.company} first${over.length ? `, you said ${say(over[0]!.next!, { weekday: 'long' })}` : ''}. ${count(due.length - 1, 'more call')} today.` : 'No calls are planned for today.',
      columns: [{ key: 'late', label: 'Late', full: 'Late', value: over.length, tone: 'bad' }, ...Array.from({ length: 7 }, (_, i): WorkColumn => { const d = plus(today, i); return { key: d, label: i ? say(d, { weekday: 'short', day: 'numeric' }) : 'Today', full: i ? say(d, { weekday: 'long', day: 'numeric', month: 'short' }) : 'Today', value: open.filter((x) => x.next === d).length }; }), { key: 'later', label: 'Later', full: 'Later', value: open.filter((d) => callOf(d) === 'later').length }, { key: 'none', label: 'No call planned', full: 'No call planned', value: open.filter((d) => !d.next).length, tone: 'warn' }],
      rows: open.map((d) => row(d, { group: callOf(d), when: !d.next ? 'Not planned' : d.next === today ? 'Today' : say(d.next), whenAt: d.next ? Date.parse(d.next) : Infinity, state: stageName[d.stage], tone: !d.next ? 'warn' : d.next < today ? 'bad' : 'plain' })),
    },
    {
      id: 'quotes', label: 'Quotes out', value: short(sum(quotes)), note: old.length ? `${old.length} older than a week` : 'All from this week', tone: old.length ? 'bad' : 'good', money: true, heads: ['Company', 'Sent', 'Status', 'Amount'], none: 'No quote is waiting for an answer.',
      says: old.length ? `${old[0]!.company} has had your quote for ${count(between(old[0]!.since, today), 'day')}.` : quotes.length ? `${count(quotes.length, 'quote')} out, none older than a week.` : 'No quote is waiting for an answer.',
      columns: quotes.length ? ages.map(([key, from]) => ({ key, label: key, full: key, value: sum(quotes.filter((d) => ageOf(d) === key)), tone: from > 7 ? 'bad' : 'plain' })) : [],
      rows: quotes.map((d) => row(d, { group: ageOf(d), when: say(d.since), whenAt: Date.parse(d.since), state: did[d.id] === 'chased' ? 'Asked today' : d.next ? `Call on ${say(d.next)}` : `No word for ${count(between(d.spoke, today), 'day')}`, tone: did[d.id] || d.next ? 'plain' : 'warn' })),
    },
    {
      id: 'won', label: 'Won this month', value: short(wonSum), ...(before ? { note: `${Math.abs(Math.round((wonSum / before - 1) * 100))}% ${wonSum < before ? 'less' : 'more'} than ${say(wasFirst, { month: 'short' })}`, up: wonSum >= before, tone: wonSum < before ? 'bad' : 'good' } : { note: 'Nothing to compare', tone: 'plain' }), money: true, climb: true, down: true, goal: ours && gap > 0 ? target : undefined, mark: say(wasFirst, { month: 'long' }), heads: ['Company', 'Won', 'With', 'Amount'], none: 'Nothing won this month yet.',
      says: !ours ? `${count(wins.length, 'deal')} won this month.` : gap <= 0 ? `You are ${short(-gap)} over the target for ${say(today, { month: 'long' })}.` : `${short(gap)} to go this month. ${sum(open.filter((d) => d.stage === 'agreed')) >= gap ? 'The deals already agreed would cover it.' : 'The deals already agreed are not enough.'}`,
      columns: byDay, rows: wins.map((d) => row(d, { group: d.since, when: say(d.since), whenAt: Date.parse(d.since), state: d.owner, tone: 'good' })),
    },
    {
      id: 'lost', label: 'Lost in 90 days', value: short(sum(lost)), note: count(lost.length, 'deal'), tone: 'plain', money: true, down: true, heads: ['Company', 'Lost', 'Why', 'Amount'], none: 'Nothing lost in 90 days.',
      says: reasons.length ? `${reasons[0]!.why} cost you the most: ${short(sum(reasons[0]!.all))} in ${count(reasons[0]!.all.length, 'deal')}.` : 'Nothing lost in 90 days.',
      columns: reasons.map(({ why, all }) => ({ key: why, label: why, full: why, value: sum(all) })), rows: lost.map((d) => row(d, { group: d.why ?? 'Not noted', when: say(d.since), whenAt: Date.parse(d.since), state: d.why ?? 'Not noted', tone: 'plain' })),
    },
  ];
  const needs: WorkNeed[] = [
    { name: 'Call today', view: 'calls', items: due.map((d) => ({ id: d.id, title: d.company, more: `${d.next === today ? 'Today' : `${count(between(d.next!, today), 'day')} late`}, ${d.what}`, act: { kind: 'called', label: 'Called', done: `Called ${d.company}` } })) },
    { name: 'Chase the quote', view: 'quotes', items: chase.map((d) => ({ id: d.id, title: d.company, more: `${short(d.amount)}, sent ${count(between(d.since, today), 'day')} ago`, act: { kind: 'chased', label: 'Ask', done: `Asked ${d.company} about the quote` } })) },
    { name: 'Gone quiet', view: 'open', items: quiet.filter((d) => d.stage !== 'quote').map((d) => ({ id: d.id, title: d.company, more: `${short(d.amount)}, last spoke ${say(d.spoke)}`, act: { kind: 'planned', label: 'Plan a call', done: `Call with ${d.company} planned for tomorrow` } })) },
  ];

  return (
    <WorkScreen
      title={say(today, { weekday: 'long', day: 'numeric', month: 'long' })} views={views} needs={needs} file={today}
      onAct={(kind, id) => { setDid((d) => ({ ...d, [id]: kind as Act })); onAct?.(kind as Act, id); }}
      tools={owners.length > 1 && (
        <Select value={owner} onValueChange={setOwner}>
          <SelectTrigger aria-label="Whose deals" className="h-8 w-auto gap-1.5 border-transparent bg-transparent px-2 text-[13px] font-medium shadow-none hover:bg-secondary"><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value="all">Everyone's deals</SelectItem>{owners.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
        </Select>
      )}
    />
  );
}

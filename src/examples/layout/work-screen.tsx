import * as React from 'react';
import { plural } from '@/components/ui/format';
import { WorkScreen, type WorkView } from '@/components/ui/work-screen';

const start = [{ id: 'T-31', who: 'Harbour House', what: 'Chair arm is loose', days: 4 }, { id: 'T-34', who: 'Mint Cafe', what: 'One table missing', days: 1 }, { id: 'T-35', who: 'Orbit Labs', what: 'Wrong colour', days: 0 }];

/** A small one, for complaints. You work out the figures; the screen does the rest. */
export default function WorkScreenDemo() {
  const [open, setOpen] = React.useState(start);
  const old = open.filter((t) => t.days > 2);
  const views: WorkView[] = [{
    id: 'open', label: 'Open complaints', value: String(open.length), note: old.length ? `${old.length} older than 2 days` : 'All new', tone: old.length ? 'bad' : 'good', heads: ['Customer', 'Waiting', 'Status', 'Number'], none: 'No complaints.',
    says: old.length ? `${old[0]!.who} has waited ${old[0]!.days} days for an answer.` : 'Nobody has waited longer than two days.',
    columns: ['Today', '1 to 2 days', 'Longer'].map((label, i) => ({ key: label, label, full: label, value: open.filter((t) => [t.days < 1, t.days > 0 && t.days < 3, t.days > 2][i]).length, tone: i === 2 ? 'bad' : 'plain' })),
    rows: open.map((t) => ({ id: t.id, group: t.days < 1 ? 'Today' : t.days < 3 ? '1 to 2 days' : 'Longer', name: t.who, more: t.what, when: t.days ? plural(t.days, 'day', 'days') : 'Today', whenAt: -t.days, state: t.days > 2 ? 'Late' : 'Open', tone: t.days > 2 ? 'bad' : 'plain', value: t.id, n: 1, facts: [['What', t.what]], act: { kind: 'solve', label: 'Mark as solved', done: `${t.id} is solved` } })),
  }];
  return <WorkScreen className="rounded-xl border" title="Complaints" views={views} needs={[{ name: 'Answer', items: open.map((t) => ({ id: t.id, title: t.who, more: t.what, act: { kind: 'solve', label: 'Solved', done: `${t.id} is solved` } })) }]} onAct={(_, id) => setOpen((all) => all.filter((t) => t.id !== id))} />;
}

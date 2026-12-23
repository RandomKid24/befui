'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Hierarchy, moveNode, type HierarchyNode } from '@/components/ui/hierarchy';
import { Segmented } from '@/components/ui/segmented';
import { cn } from '@/lib/utils';

// A reorganisation you try out before announcing it: drag teams on the left, read what it does to the company on the right.
type Team = { id: string; label: string; lead: string; people: number; cost: number; children?: Team[] };
const COMPANY: Team = {
  id: 'co', label: 'Northwind Retail', lead: 'Meera Iyer', people: 1, cost: 90, children: [
    { id: 'eng', label: 'Engineering', lead: 'Aarav Mehta', people: 2, cost: 84, children: [
      { id: 'platform', label: 'Platform', lead: 'Rohan Das', people: 6, cost: 168, children: [{ id: 'security', label: 'Security', lead: 'Tara Sen', people: 3, cost: 96 }] },
      { id: 'mobile', label: 'Mobile apps', lead: 'Diya Rao', people: 9, cost: 216 },
      { id: 'data', label: 'Data', lead: 'Imran Qureshi', people: 5, cost: 140 },
    ] },
    { id: 'ops', label: 'Operations', lead: 'Kabir Shah', people: 2, cost: 60, children: [
      { id: 'warehouse', label: 'Warehouse', lead: 'Leela Nair', people: 22, cost: 132 },
      { id: 'support', label: 'Customer support', lead: 'Omar Khan', people: 14, cost: 98 },
      { id: 'fleet', label: 'Delivery fleet', lead: 'Sana Pillai', people: 18, cost: 90 },
    ] },
    { id: 'sales', label: 'Sales', lead: 'Nikhil Patil', people: 3, cost: 75, children: [{ id: 'partners', label: 'Partners', lead: 'Ira Bose', people: 4, cost: 72 }] },
    { id: 'people', label: 'People', lead: 'Isha Nair', people: 6, cost: 78 },
    { id: 'finance', label: 'Finance', lead: 'Dev Kapoor', people: 7, cost: 105 },
    { id: 'it', label: 'Office IT', lead: 'Anya Roy', people: 4, cost: 44 },
    { id: 'legal', label: 'Legal', lead: 'Vikram Rao', people: 2, cost: 58 },
  ],
};
type Measure = 'people' | 'cost';
const LEAD_LIMIT = 5; // teams one person can look after well
const teams = new Map<string, Team>();
const home = new Map<string, { parent?: string; index: number }>();
const toNode = (t: Team, index = 0, parent?: string): HierarchyNode => {
  teams.set(t.id, t);
  home.set(t.id, { parent, index });
  return { id: t.id, label: t.label, description: t.lead, children: t.children?.map((c, i) => toNode(c, i, t.id)) };
};
const TODAY = [toNode(COMPANY)];
const withValue = (n: HierarchyNode, by: Measure): HierarchyNode => ({ ...n, value: teams.get(n.id)![by], children: n.children?.map((c) => withValue(c, by)) });
const sum = (n: HierarchyNode, by: Measure): number => teams.get(n.id)![by] + (n.children ?? []).reduce((s, c) => s + sum(c, by), 0);
const walk = (n: HierarchyNode, depth = 1, parent?: string): { node: HierarchyNode; depth: number; parent?: string }[] => [{ node: n, depth, parent }, ...(n.children ?? []).flatMap((c) => walk(c, depth + 1, n.id))];
const show = (v: number, by: Measure) => (by === 'people' ? String(v) : v >= 100 ? `₹${(v / 100).toFixed(1)} Cr` : `₹${v} L`);
const name = (id?: string) => (id ? teams.get(id)!.label : 'the top level');

export default function ReorgPlanner() {
  const [plan, setPlan] = React.useState(TODAY);
  const [by, setBy] = React.useState<Measure>('people');
  const [selected, setSelected] = React.useState('it');
  const nodes = React.useMemo(() => plan.map((n) => withValue(n, by)), [plan, by]);

  const all = plan.flatMap((n) => walk(n));
  const moved = all.filter((r) => home.get(r.node.id)!.parent !== r.parent);
  const affected = new Set(moved.flatMap((r) => walk(r.node).map((x) => x.node.id)));
  const people = [...affected].reduce((s, id) => s + teams.get(id)!.people, 0);
  const layers = Math.max(...all.map((r) => r.depth));
  const leads = all.filter((r) => r.node.children?.length).map((r) => r.node);
  const over = leads.filter((l) => l.children!.length > LEAD_LIMIT);

  // departments are whatever reports to the top, in today's order, with any new one after them
  const now = TODAY[0]!.children!;
  const next = plan[0]!.children ?? [];
  const rows = [...now, ...next.filter((n) => !now.some((d) => d.id === n.id))].map((d) => {
    const was = now.find((x) => x.id === d.id);
    const will = next.find((x) => x.id === d.id);
    return { id: d.id, label: d.label, was: was ? sum(was, by) : 0, will: will ? sum(will, by) : 0, into: will ? undefined : all.find((r) => r.node.id === d.id)?.parent };
  });
  const top = Math.max(...rows.flatMap((r) => [r.was, r.will]));

  return (
    <div className="overflow-hidden rounded-2xl border bg-background text-left text-foreground">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b px-5 py-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">New structure, draft</h1>
          <p className="mt-0.5 text-sm text-muted-foreground" aria-live="polite">{moved.length ? `${moved.length} ${moved.length === 1 ? 'team moves' : 'teams move'}, ${people} people get a new department or lead` : 'Same as today. Drag a team onto another to try a change.'}</p>
        </div>
        <div className="flex items-center gap-2">
          <Segmented value={by} onValueChange={setBy} aria-label="Show" options={[{ value: 'people', label: 'People' }, { value: 'cost', label: 'Yearly cost' }]} />
          <Button size="sm" variant="outline" disabled={!moved.length} onClick={() => setPlan(TODAY)}>Start again</Button>
        </div>
      </header>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <section aria-label="Structure" className="border-b p-5 lg:border-b-0 lg:border-e">
          <Hierarchy
            nodes={nodes} defaultExpanded="all" searchable searchPlaceholder="Find a team" aria-label="Company structure"
            valueLabel={by === 'people' ? 'people' : undefined} formatValue={(v) => show(v, by)}
            selected={selected} onSelect={(n) => setSelected(n.id)}
            onMove={(m) => { if (m.parent) setPlan((p) => moveNode(p, m)); }}
          />
        </section>

        <div className="divide-y">
          <section aria-labelledby="rp-size" className="p-5">
            <div className="flex items-baseline justify-between gap-3">
              <h2 id="rp-size" className="text-sm font-semibold">Department size</h2>
              <p className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5"><span aria-hidden className="h-2.5 w-4 rounded-sm bg-primary" />Draft</span>
                <span className="flex items-center gap-1.5"><span aria-hidden className="h-3.5 w-0.5 bg-foreground" />Today</span>
              </p>
            </div>
            <ul className="mt-3 grid gap-1">
              {rows.map((r) => {
                const d = r.will - r.was;
                return (
                  <li key={r.id}>
                    <button type="button" onClick={() => setSelected(r.id)} aria-pressed={selected === r.id} className={cn('grid w-full grid-cols-[minmax(0,1fr)_3.75rem_4.25rem] items-center gap-x-3 gap-y-2 sm:grid-cols-[7rem_minmax(0,1fr)_3.75rem_4.25rem] rounded-md px-2 py-1.5 text-left text-[13px] outline-none transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring/50', selected === r.id && 'bg-accent hover:bg-accent')}>
                      <span className="truncate font-medium">{r.label}</span>
                      <span aria-hidden className="relative order-last col-span-3 h-3 sm:order-none sm:col-span-1">
                        <span className="absolute inset-y-0 start-0 rounded-e-sm bg-primary transition-[width] duration-(--dur-medium) ease-out motion-reduce:transition-none" style={{ width: `${(r.will / top) * 100}%` }} />
                        {r.was > 0 && <span className="absolute -inset-y-1 w-0.5 bg-foreground" style={{ insetInlineStart: `calc(${(r.was / top) * 100}% - 2px)` }} />}
                      </span>
                      <span className="text-end tabular-nums">{r.will ? show(r.will, by) : ''}</span>
                      <span className={cn('truncate text-end text-xs tabular-nums', d ? 'font-medium' : 'text-muted-foreground')}>{r.into ? 'folded in' : d ? `${d > 0 ? '+' : '−'}${show(Math.abs(d), by)}` : 'same'}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>

          <section aria-labelledby="rp-leads" className="p-5">
            <div className="flex items-baseline justify-between gap-3">
              <h2 id="rp-leads" className="text-sm font-semibold">Teams per lead</h2>
              <p className="text-xs text-muted-foreground">{layers} layers, up to {LEAD_LIMIT} teams each</p>
            </div>
            <ul className="mt-3 grid gap-2.5">
              {leads.map((l) => {
                const n = l.children!.length;
                return (
                  <li key={l.id} className="grid grid-cols-[7rem_minmax(0,1fr)_auto] items-center gap-3 px-2 text-[13px]">
                    <span className="min-w-0"><span className="block truncate font-medium">{teams.get(l.id)!.lead}</span><span className="block truncate text-xs text-muted-foreground">{l.label}</span></span>
                    <span aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.max(n, LEAD_LIMIT) }, (_, i) => <span key={i} className={cn('size-3 rounded-full transition-colors', i >= n ? 'border border-dashed border-muted-foreground/40' : i < LEAD_LIMIT ? 'bg-foreground' : 'bg-destructive')} />)}</span>
                    <span className={cn('text-end text-xs tabular-nums', n > LEAD_LIMIT ? 'font-medium text-destructive' : 'text-muted-foreground')}>{n > LEAD_LIMIT ? `${n - LEAD_LIMIT} too many` : n}</span>
                  </li>
                );
              })}
            </ul>
            {over.length > 0 && <p className="mt-3 px-2 text-xs text-muted-foreground">Move {over[0]!.children!.length - LEAD_LIMIT} of the teams under {name(over[0]!.id)} to another lead to fix this.</p>}
          </section>

          <section aria-labelledby="rp-moves" className="p-5">
            <h2 id="rp-moves" className="text-sm font-semibold">What changes</h2>
            {moved.length === 0 ? <p className="mt-2 text-[13px] text-muted-foreground">Nothing yet. You can also select a team and hold Alt with an arrow key.</p> : (
              <ul className="mt-2 divide-y text-[13px]">
                {moved.map(({ node, parent }) => {
                  const back = moveNode(plan, { id: node.id, ...home.get(node.id)! });
                  return (
                    <li key={node.id} className="flex items-center justify-between gap-3 py-2">
                      <span className="min-w-0"><b className="font-medium">{node.label}</b> <span className="text-muted-foreground">goes from {name(home.get(node.id)!.parent)} to</span> {name(parent)}</span>
                      <Button size="xs" variant="ghost" disabled={back === plan} title={back === plan ? `${name(home.get(node.id)!.parent)} is under ${node.label} now, move that first` : undefined} onClick={() => setPlan(back)} aria-label={`Put ${node.label} back`}>Put back</Button>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

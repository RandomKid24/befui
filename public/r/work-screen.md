# Work screen (`work-screen`)

> The frame behind the daily work dashboards: a few figures, each with a chart, a plain sentence and its rows, and beside them what waits for a decision. You pass figures and rows; it filters, sorts, searches, exports and opens a row.

Group: Layout. See it work: https://befui.vercel.app/components/work-screen

## When to use it

- ERP or business home screen, company overview (the same frame for any other job). Others for this job: `block:analytics-dashboard`, `block:sales-dashboard`, `block:finance-dashboard`, `block:team-pulse`, `block:owner-overview` (start here: figures, chart, table and a list of decisions, from your own rows).

## Add it

```bash
npx github:RandomKid24/befui add work-screen
```

```tsx
import { WorkChart, WorkScreen, csvCell, saveCsv } from '@/components/ui/work-screen';
```

The file lands in `src/components/ui/work-screen.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [drawer](https://befui.vercel.app/r/drawer.md), [format](https://befui.vercel.app/r/format.md), [icons](https://befui.vercel.app/r/icons.md), [search-input](https://befui.vercel.app/r/search-input.md), [table](https://befui.vercel.app/r/table.md), [toast](https://befui.vercel.app/r/toast.md).

## Props

### WorkChart
Columns you can pick, with the period before as a mark, or a running total with its target.

- `view` (required): `WorkView`
- `picked`: `string`
- `onPick` (required): `(key?: string) => void`

### WorkScreen
A screen for daily work: a few figures, each with a chart, a plain sentence and the rows behind it, and beside them what waits for a decision. You work out the figures from your own rows; this shows them, filters, sorts, searches, exports and opens a row.

- `title` (required): `React.ReactNode`
- `tools`: `React.ReactNode`
- `views` (required): `WorkView[]`
- `needs`: `WorkNeed[]`, default `[]`
- `file`: `string`, default `''`
- `onAct`: `(kind: string, id: string) => void`
- `className`: `string`

## Types

```ts
interface WorkView {
  id: string; label: string;
  /** Heading of the table, if it lists more than the figure counts. */
  list?: string;
  value: string; note: string; up?: boolean; tone: WorkTone;
  /** The figure in one plain sentence. */
  says: string;
  /** What the mark on each column means. */
  mark?: string;
  /** Draw the running total, and this total at the end if there is a target. */
  climb?: boolean; goal?: number;
  money?: boolean; unit?: string;
  heads: readonly [string, string, string, string];
  columns: WorkColumn[];
  rows: WorkRow[];
  none: string;
  /** Newest or largest first. */
  down?: boolean;
  /** Your own drawing instead of the columns. The columns still name what can be picked. */
  chart?: (at: { picked?: string; onPick: (key?: string) => void; onOpen: (row: string) => void }) => React.ReactNode;
}

type WorkTone = 'good' | 'bad' | 'warn' | 'plain';

interface WorkColumn { key: string; label: string; full: string; value: number; /** What to compare the column with. */ mark?: number; tone?: WorkTone; /** Not here yet: no column, and it cannot be picked. */ quiet?: boolean }

interface WorkRow {
  id: string;
  /** The column or columns this row belongs to: picking one leaves only its rows. */
  group: string | readonly string[];
  name: string; more: string;
  /** What the second cell says, and the number it sorts by. */
  when: string; whenAt: number;
  state: string; tone: WorkTone;
  /** What the last cell says, and the number it sorts by and exports. */
  value: string; n: number;
  /** Shown when the row is opened. */
  facts: readonly (readonly [string, string])[];
  act?: WorkAct;
}

interface WorkAct { kind: string; label: string; done: string }

interface WorkNeed { name: string; view?: string; items: { id: string; title: string; more: string; act: WorkAct; no?: WorkAct }[] }
```

## Functions

- `csvCell(v: string | number)`: Safe for spreadsheets: quotes are doubled, and a cell cannot start a formula.
- `saveCsv(name: string, rows: readonly (readonly (string | number)[])[])`: Downloads rows as a CSV file. The first row is the heading.

## Example

```tsx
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
```

## Without React

- HTML and htmx: `<bef-work-chart>`, `<bef-work-screen>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/work-screen.json

Source: https://befui.vercel.app/r/work-screen.json (`files[0].content`).

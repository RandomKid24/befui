# Tree table (`tree-table`)

> Table whose rows have child rows. Expand and collapse branches by click or arrow keys.

Group: Tables. See it work: https://befui.vercel.app/#/components/tree-table

## When to use it

- Show rows of data (rows with child rows). Others for this job: `resizable-table` (drag the column widths), `sparkline-table` (a trend line in each row), `pivot-table` (cross-tab with totals), `cohort-table` (retention by signup month), `permission-matrix` (roles by permissions).

## Add it

```bash
npx github:RandomKid24/befui add tree-table
```

```tsx
import { TreeTable } from '@/components/ui/tree-table';
```

The file lands in `src/components/ui/tree-table.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### TreeTable
Table whose rows can have child rows. Click the arrow (or press Right and Left on a row) to open and close a branch.

- `rows` (required): `T[]`
- `columns` (required): `TreeColumn<T>[]`
- `defaultExpanded`: `string[] | 'all'`, default `[]`. Ids of rows that start open. Use `'all'` to open everything
- `onRowClick`: `(row: T) => void`
- `className`: `string`

## Types

```ts
interface TreeColumn<T extends TreeRow> {
  key: string;
  header: React.ReactNode;
  /** The first column holds the expand arrow and indents by depth. */
  render?: (row: T, depth: number) => React.ReactNode;
  align?: 'start' | 'end';
  className?: string;
}

interface TreeRow {
  id: string;
  children?: TreeRow[];
  [key: string]: unknown;
}
```

## Example

```tsx
import { Badge } from '@/components/ui/badge';
import { TreeTable, type TreeRow } from '@/components/ui/tree-table';

interface Budget extends TreeRow { name: string; owner: string; budget: number; spent: number; children?: Budget[] }

const rows: Budget[] = [
  { id: 'eng', name: 'Engineering', owner: 'Aarav Mehta', budget: 9_000_000, spent: 6_400_000, children: [
    { id: 'eng-web', name: 'Web platform', owner: 'Ananya K.', budget: 4_000_000, spent: 3_100_000, children: [
      { id: 'eng-web-fe', name: 'Frontend', owner: 'Ananya K.', budget: 2_200_000, spent: 1_800_000 },
      { id: 'eng-web-be', name: 'Backend', owner: 'Kabir Shah', budget: 1_800_000, spent: 1_300_000 },
    ] },
    { id: 'eng-mobile', name: 'Mobile', owner: 'Rohan Das', budget: 3_000_000, spent: 2_100_000 },
    { id: 'eng-infra', name: 'Infrastructure', owner: 'Kabir Shah', budget: 2_000_000, spent: 1_200_000 },
  ] },
  { id: 'sales', name: 'Sales', owner: 'Vikram Joshi', budget: 5_000_000, spent: 5_300_000, children: [
    { id: 'sales-in', name: 'India', owner: 'Vikram Joshi', budget: 3_000_000, spent: 3_400_000 },
    { id: 'sales-me', name: 'Middle East', owner: 'Isha Nair', budget: 2_000_000, spent: 1_900_000 },
  ] },
  { id: 'ops', name: 'People Ops', owner: 'Isha Nair', budget: 1_500_000, spent: 900_000 },
];
const lakh = (n: number) => `₹${(n / 100_000).toFixed(1)}L`;

export default function TreeTableDemo() {
  return (
    <TreeTable
      className="w-full"
      rows={rows}
      defaultExpanded={['eng']}
      columns={[
        { key: 'name', header: 'Department' },
        { key: 'owner', header: 'Owner' },
        { key: 'budget', header: 'Budget', align: 'end', render: (r) => lakh(r.budget) },
        { key: 'spent', header: 'Spent', align: 'end', render: (r) => lakh(r.spent) },
        { key: 'status', header: 'Status', render: (r) => (r.spent > r.budget ? <Badge variant="danger">Over</Badge> : <Badge variant="success">On track</Badge>) },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-tree-table>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/tree-table.json

Source: https://befui.vercel.app/r/tree-table.json (`files[0].content`).

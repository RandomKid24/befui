# Pivot table (`pivot-table`)

> Cross-tab of your rows: one field down the side, another across the top, sum, count, average, min or max in each cell, with totals and heat shading.

Group: Tables. See it work: https://befui.vercel.app/#/components/pivot-table

## When to use it

- Show rows of data (cross-tab with totals). Others for this job: `cohort-table` (retention by signup month), `permission-matrix` (roles by permissions), `order-pipeline-table` (orders and their stage), `comparison-table` (plans by features), `virtual-list` (thousands of rows).

## Add it

```bash
npx github:RandomKid24/befui add pivot-table
```

```tsx
import { PivotTable } from '@/components/ui/pivot-table';
```

The file lands in `src/components/ui/pivot-table.tsx`.

## Props

### PivotTable
Cross-tab of your rows: one field down the side, another across the top, and a summed (or counted, averaged...) value in each cell. Totals are included. Heat shading is on by default.

- `data` (required): `T[]`
- `rows` (required): `keyof T & string`. Field shown down the side
- `columns` (required): `keyof T & string`. Field shown across the top
- `value`: `keyof T & string`. Numeric field to aggregate. Not needed for `count`
- `agg`: `'sum' | 'count' | 'avg' | 'min' | 'max'`, default `'sum'`
- `format`: `(n: number) => string`, default `(n) => n.toLocaleString()`
- `rowLabel`: `string`
- `totals`: `boolean`, default `true`
- `heat`: `boolean`, default `true`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { PivotTable } from '@/components/ui/pivot-table';
import { Segmented } from '@/components/ui/segmented';

const regions = ['North', 'South', 'West', 'East'];
const quarters = ['Q1', 'Q2', 'Q3', 'Q4'];
const products = ['Starter', 'Growth', 'Scale'];
const sales = regions.flatMap((region, i) => quarters.flatMap((quarter, j) => products.map((product, k) => ({ region, quarter, product, revenue: ((i + 2) * (j + 3) * (k + 1) * 37_000) % 900_000 + 120_000 }))));

export default function PivotTableDemo() {
  const [by, setBy] = React.useState<'quarter' | 'product'>('quarter');
  return (
    <div className="grid w-full gap-4">
      <Segmented value={by} onValueChange={setBy} options={[{ value: 'quarter', label: 'By quarter' }, { value: 'product', label: 'By product' }]} />
      <PivotTable data={sales} rows="region" columns={by} value="revenue" rowLabel="Region" format={(n) => `₹${(n / 100_000).toFixed(1)}L`} />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-pivot-table>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/pivot-table.json

Source: https://befui.vercel.app/r/pivot-table.json (`files[0].content`).

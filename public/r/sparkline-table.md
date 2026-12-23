# Sparkline table (`sparkline-table`)

> A table where every row has its own trend line and a green or red change chip. Metrics by team, product or region.

Group: Tables. See it work: https://befui.vercel.app/#/components/sparkline-table

## When to use it

- Shows: A table where every row carries its own small trend line and a change chip.
- Read it: The line is the trend, oldest on the left. The chip is the change from the first point to the last: green is good news, red is bad. For things like churn or cost set higherIsBetter to false so a fall shows green.
- Use it for: Comparing many metrics, teams or products at a glance with their direction.
- Skip it when: Trends with very few points, or when exact numbers matter more than direction.

## Add it

```bash
npx github:RandomKid24/befui add sparkline-table
```

```tsx
import { SparklineTable } from '@/components/ui/sparkline-table';
```

The file lands in `src/components/ui/sparkline-table.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md), [icons](https://befui.vercel.app/r/icons.md).

## Props

### SparklineTable
A table where every row carries its own trend line and a green or red change chip. Good for metrics by team, product or region. Set `higherIsBetter={false}` for things like churn or cost, where a fall is good news.

- `rows` (required): `SparkRow[]`
- `nameLabel`: `string`, default `'Metric'`
- `valueLabel`: `string`, default `'Now'`
- `higherIsBetter`: `boolean`, default `true`
- `className`: `string`

## Types

```ts
interface SparkRow {
  name: string;
  /** The current value, shown as text. */
  value: string;
  /** The trend, oldest first. The delta is worked out from the first and last point unless you pass `delta`. */
  trend: number[];
  /** Percent change. */
  delta?: number;
}
```

## Example

```tsx
import { SparklineTable } from '@/components/ui/sparkline-table';

export default function SparklineTableDemo() {
  return (
    <SparklineTable
      className="w-[36rem] max-w-full"
      nameLabel="Team"
      valueLabel="Revenue"
      rows={[
        { name: 'Enterprise', value: '₹18.2 Cr', trend: [8, 9, 9.5, 12, 13, 15, 17, 18.2] },
        { name: 'Mid-market', value: '₹9.4 Cr', trend: [10, 9.8, 9.9, 9.6, 9.5, 9.2, 9.5, 9.4] },
        { name: 'SMB', value: '₹4.1 Cr', trend: [6, 5.5, 5.2, 4.8, 4.6, 4.4, 4.2, 4.1] },
        { name: 'Partners', value: '₹6.7 Cr', trend: [2, 2.8, 3.1, 4, 4.4, 5.6, 6, 6.7] },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-sparkline-table>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/sparkline-table.json

Source: https://befui.vercel.app/r/sparkline-table.json (`files[0].content`).

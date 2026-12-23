# Bump chart (`bump-chart`)

> Rank over time as smooth lines that swap places. Lines draw in one by one; hover a line or name to follow it.

Group: Charts. See it work: https://befui.vercel.app/#/components/bump-chart

## When to use it

- Shows: How rank changes over time. Not the values, only the order.
- Read it: Each line is one item. Numbers in the dots are ranks, with 1 at the top. A line moving up means the item climbed. Crossing lines swapped places.
- Use it for: Leaderboards by month, search position, product popularity, league tables.
- Skip it when: When the gap between ranks matters (first can be far ahead of second): use a line chart of the values.

## Add it

```bash
npx github:RandomKid24/befui add bump-chart
```

```tsx
import { BumpChart } from '@/components/ui/bump-chart';
```

The file lands in `src/components/ui/bump-chart.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### BumpChart
Bump chart: how rank changes over time (leaderboard by month, search position, product popularity). Smooth lines swap places between columns. Lines draw in one by one on scroll; hover a line or a name to follow it.

- `series` (required): `BumpSeries[]`
- `labels` (required): `string[]`
- `className`: `string`

## Types

```ts
interface BumpSeries {
  name: string;
  /** Rank at each label, 1 is best. */
  ranks: number[];
  /** Any text color class. Defaults cycle through primary, success, warning, info. */
  color?: string;
}
```

## Example

```tsx
import { BumpChart } from '@/components/ui/bump-chart';

export default function BumpChartDemo() {
  return (
    <BumpChart
      className="w-[38rem] max-w-full"
      labels={['Jun', 'Jul', 'Aug', 'Sep', 'Oct']}
      series={[
        { name: 'Pune', ranks: [1, 1, 2, 3, 2] },
        { name: 'Mumbai', ranks: [2, 3, 1, 1, 1] },
        { name: 'Delhi', ranks: [3, 2, 3, 2, 3] },
        { name: 'Bengaluru', ranks: [4, 4, 4, 4, 4] },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-bump-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/bump-chart.json

Source: https://befui.vercel.app/r/bump-chart.json (`files[0].content`).

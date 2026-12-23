# Stacked bar chart (`stacked-bar-chart`)

> Bars split into colored segments that grow in on scroll, with a hover breakdown and legend. Sessions by device, revenue by plan.

Group: Charts. See it work: https://befui.vercel.app/#/components/stacked-bar-chart

## When to use it

- Shows: Bars split into colored segments: each bar is a total, each segment is a part of it.
- Read it: Bar height is the total for that period. Segment height is that part. Compare bottom segments directly, they all start at the same line; upper ones are harder.
- Use it for: Sessions by device per day, revenue by product per month.
- Skip it when: More than four segments, or when the middle segments matter most: they have no shared baseline, so use grouped bars or small multiples.

## Add it

```bash
npx github:RandomKid24/befui add stacked-bar-chart
```

```tsx
import { StackedBarChart } from '@/components/ui/stacked-bar-chart';
```

The file lands in `src/components/ui/stacked-bar-chart.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### StackedBarChart
Vertical bars split into segments (sessions by device per day, revenue by plan per month). Bars grow in when scrolled into view; hover a bar for the breakdown. `data` rows hold a label and a value per key; `keys` names and colors the segments.

- `data` (required): `{ label: string; values: Record<string, number> }[]`
- `keys` (required): `StackKey[]`
- `height`: `number`, default `200`
- `format`: `(n: number) => string`, default `(n) => n.toLocaleString('en-IN')`
- `className`: `string`

## Types

```ts
interface StackKey {
  key: string;
  label: string;
  /** Any text color class. Defaults cycle through primary, success, warning, info. */
  color?: string;
}
```

## Example

```tsx
import { StackedBarChart } from '@/components/ui/stacked-bar-chart';

export default function StackedBarChartDemo() {
  return (
    <StackedBarChart
      className="w-full max-w-lg"
      keys={[{ key: 'mobile', label: 'Mobile' }, { key: 'desktop', label: 'Desktop', color: 'text-success' }, { key: 'tablet', label: 'Tablet', color: 'text-warning' }]}
      data={[
        { label: 'Mon', values: { mobile: 420, desktop: 310, tablet: 40 } },
        { label: 'Tue', values: { mobile: 480, desktop: 350, tablet: 52 } },
        { label: 'Wed', values: { mobile: 450, desktop: 380, tablet: 48 } },
        { label: 'Thu', values: { mobile: 520, desktop: 340, tablet: 60 } },
        { label: 'Fri', values: { mobile: 610, desktop: 290, tablet: 44 } },
        { label: 'Sat', values: { mobile: 700, desktop: 150, tablet: 38 } },
        { label: 'Sun', values: { mobile: 640, desktop: 130, tablet: 35 } },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-stacked-bar-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/stacked-bar-chart.json
- Flutter: `BefStackSeries`, `BefStackedBarChart`, added with `npx github:RandomKid24/befui add stacked-bar-chart --flutter`

Source: https://befui.vercel.app/r/stacked-bar-chart.json (`files[0].content`).

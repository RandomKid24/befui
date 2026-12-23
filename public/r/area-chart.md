# Area chart (`area-chart`)

> Smooth gradient areas, stacked or overlapping, that wipe in on scroll. Hover for a readout across series.

Group: Charts. See it work: https://befui.vercel.app/#/components/area-chart

## When to use it

- Shows: A line chart with the space under it filled in, so the total amount feels like volume. Stacked, it also shows what each part adds.
- Read it: Stacked: the top edge is the total, each colored band is one part, and a band getting thicker means that part grew. Overlap mode compares series that each start at zero.
- Use it for: Traffic by source, revenue by plan, any total made of parts that changes over time.
- Skip it when: Many series (more than four bands get unreadable), or when you must compare the exact size of a middle band: its baseline moves, so use lines.

## Add it

```bash
npx github:RandomKid24/befui add area-chart
```

```tsx
import { AreaChart, smoothPath } from '@/components/ui/area-chart';
```

The file lands in `src/components/ui/area-chart.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### AreaChart
Smooth area chart with a gradient fill, in plain SVG. `stacked` piles the series on top of each other (traffic by source); otherwise they overlap. The areas wipe in when scrolled into view; hover for a readout.

- `series` (required): `AreaSeries[]`
- `labels` (required): `string[]`
- `stacked`: `boolean`, default `false`
- `smooth`: `boolean`, default `true`
- `format`: `(n: number) => string`, default `(n) => String(n)`
- `className`: `string`

## Types

```ts
interface AreaSeries {
  name: string;
  data: number[];
  /** Any text color class. Defaults cycle through primary, success, warning, info. */
  color?: string;
}
```

## Functions

- `smoothPath(pts: [number, number][])`: Smooth path through points (Catmull-Rom turned into cubic curves).

## Example

```tsx
import * as React from 'react';
import { AreaChart } from '@/components/ui/area-chart';
import { Segmented } from '@/components/ui/segmented';

export default function AreaChartDemo() {
  const [mode, setMode] = React.useState<'stacked' | 'overlap'>('stacked');
  return (
    <div className="grid w-full max-w-xl gap-4">
      <Segmented value={mode} onValueChange={setMode} options={[{ value: 'stacked', label: 'Stacked' }, { value: 'overlap', label: 'Overlap' }]} className="justify-self-start" />
      <AreaChart
        stacked={mode === 'stacked'}
        labels={['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct']}
        format={(n) => `${n}K`}
        series={[
          { name: 'Organic', data: [12, 14, 13, 18, 21, 24, 27] },
          { name: 'Paid', data: [6, 8, 9, 10, 12, 11, 14] },
          { name: 'Referral', data: [3, 3, 4, 5, 6, 8, 9] },
        ]}
      />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-area-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/area-chart.json

Source: https://befui.vercel.app/r/area-chart.json (`files[0].content`).

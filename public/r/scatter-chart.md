# Scatter chart (`scatter-chart`)

> Scatter and bubble chart with axis labels, groups by color and a nearest-point hover. Points pop in one by one on scroll.

Group: Charts. See it work: https://befui.vercel.app/#/components/scatter-chart

## When to use it

- Shows: Each dot is one item, placed by two numbers. Bubble size can add a third, color a fourth.
- Read it: Right means a bigger x value, higher means a bigger y. A cloud sloping up means the two numbers rise together. Dots far from the cloud are outliers. Bigger bubbles mean a bigger size value.
- Use it for: Seats vs revenue per customer, price vs rating, spotting outliers and clusters.
- Skip it when: Fewer than 10 points (use a table), or time series (use a line chart).

## Add it

```bash
npx github:RandomKid24/befui add scatter-chart
```

```tsx
import { ScatterChart } from '@/components/ui/scatter-chart';
```

The file lands in `src/components/ui/scatter-chart.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### ScatterChart
Scatter and bubble chart in plain SVG. Points pop in one by one when scrolled into view; hover the nearest point for its readout. Give points a `size` for bubbles and a `group` to color them by category. `xLabel` and `yLabel` name the axes.

- `points` (required): `ScatterPoint[]`
- `groups`: `ScatterGroup[]`, default `[{ name: 'Points' }]`
- `xLabel`: `string`
- `yLabel`: `string`
- `formatX`: `(n: number) => string`, default `(n) => String(n)`
- `formatY`: `(n: number) => string`, default `(n) => String(n)`
- `className`: `string`

## Types

```ts
interface ScatterPoint {
  x: number;
  y: number;
  /** Makes it a bubble: area scales with the value. */
  size?: number;
  label?: string;
  /** Index into `groups`. */
  group?: number;
}

interface ScatterGroup {
  name: string;
  /** Any text color class. Defaults cycle through primary, success, warning, info. */
  color?: string;
}
```

## Example

```tsx
import * as React from 'react';
import { ScatterChart, type ScatterPoint } from '@/components/ui/scatter-chart';

// Deterministic pseudo-random so the demo looks the same every time.
const rnd = (i: number) => { const x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x); };

export default function ScatterChartDemo() {
  const points = React.useMemo<ScatterPoint[]>(() => Array.from({ length: 48 }, (_, i) => {
    const group = i % 3;
    const x = 10 + rnd(i) * 70 + group * 8;
    return { x: Math.round(x), y: Math.round(20 + x * (0.6 + group * 0.25) + rnd(i + 99) * 25), size: Math.round(20 + rnd(i + 7) * 180), group, label: `Account ${i + 1}` };
  }), []);
  return (
    <ScatterChart
      className="w-full max-w-xl"
      xLabel="Seats"
      yLabel="Monthly revenue (₹K)"
      groups={[{ name: 'Starter' }, { name: 'Pro' }, { name: 'Business' }]}
      points={points}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-scatter-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/scatter-chart.json

Source: https://befui.vercel.app/r/scatter-chart.json (`files[0].content`).

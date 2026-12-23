# Histogram chart (`histogram-chart`)

> Counts how many values fall in each range from raw data, with a smooth curve over the bars. Bars rise in turn.

Group: Charts. See it work: https://befui.vercel.app/#/components/histogram-chart

## When to use it

- Shows: How many values fall into each range.
- Read it: Each bar is a range of values. Taller means more values land there. The shape tells you the story: a hill in the middle is typical, a long tail means a few big values, two humps mean two groups.
- Use it for: Order sizes, response times, ages, exam scores.
- Skip it when: Categories (use a bar chart), or fewer than about 30 values.

## Add it

```bash
npx github:RandomKid24/befui add histogram-chart
```

```tsx
import { HistogramChart } from '@/components/ui/histogram-chart';
```

The file lands in `src/components/ui/histogram-chart.tsx`. It comes with: [area-chart](https://befui.vercel.app/r/area-chart.md), [charts](https://befui.vercel.app/r/charts.md).

## Props

### HistogramChart
Histogram: how many values fall in each range (order sizes, response times, ages, exam scores). Pass the raw `values` and a `bins` count; it does the counting. Bars touch because the ranges touch. A smooth line follows the bar tops to show the overall shape. Bars rise one after another on scroll; hover a bar for its range and count.

- `values` (required): `number[]`
- `bins`: `number`, default `12`
- `format`: `(n: number) => string`, default `(n) => String(Math.round(n * 10) / 10)`
- `curve`: `boolean`, default `true`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { HistogramChart } from '@/components/ui/histogram-chart';

// Deterministic pseudo-random bell-ish values so the demo looks the same every time.
const rnd = (i: number) => { const x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x); };

export default function HistogramChartDemo() {
  const values = React.useMemo(() => Array.from({ length: 400 }, (_, i) => Math.round(2400 + (rnd(i) + rnd(i + 400) + rnd(i + 800) - 1.5) * 1900)), []);
  return <HistogramChart className="w-[36rem] max-w-full" values={values} bins={14} format={(n) => `₹${Math.round(n)}`} />;
}
```

## Without React

- HTML and htmx: `<bef-histogram-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/histogram-chart.json

Source: https://befui.vercel.app/r/histogram-chart.json (`files[0].content`).

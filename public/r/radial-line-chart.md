# Radial line chart (`radial-line-chart`)

> A line chart bent into a circle for things that repeat: 24 hours, 12 months. A smooth closed shape grows from the middle.

Group: Charts. See it work: https://befui.vercel.app/#/components/radial-line-chart

## When to use it

- Shows: A line chart bent into a circle so the end meets the start. Good for things that repeat.
- Read it: Each spoke is one label, like an hour or a month. Distance from the center is the value. A bulge shows a busy period. Move over the chart to read the nearest spoke.
- Use it for: 24 hours, 12 months or 7 weekdays: traffic by hour, sales by month.
- Skip it when: Data that does not repeat (the start and end join, which is misleading), or exact comparison. Use a line chart.

## Add it

```bash
npx github:RandomKid24/befui add radial-line-chart
```

```tsx
import { RadialLineChart } from '@/components/ui/radial-line-chart';
```

The file lands in `src/components/ui/radial-line-chart.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### RadialLineChart
Radial line chart: a line chart bent into a circle, so the end meets the start. Made for things that repeat (24 hours, 12 months, 7 weekdays). One spoke per label, distance from the center is the value. A smooth closed shape grows from the middle on scroll; move over the chart to read the nearest spoke. `area` fills the shape.

- `series` (required): `RadialLineSeries[]`
- `labels` (required): `string[]`
- `area`: `boolean`, default `true`
- `size`: `number`, default `300`
- `format`: `(n: number) => string`, default `(n) => String(n)`
- `className`: `string`

## Types

```ts
interface RadialLineSeries {
  name: string;
  data: number[];
  /** Any text color class. Defaults cycle through primary, success, warning, info. */
  color?: string;
}
```

## Example

```tsx
import { RadialLineChart } from '@/components/ui/radial-line-chart';

export default function RadialLineChartDemo() {
  const hours = Array.from({ length: 24 }, (_, h) => `${h}`);
  const day = (peak: number, width: number, height: number) => hours.map((_, h) => { const d = Math.min(Math.abs(h - peak), 24 - Math.abs(h - peak)); return Math.round(6 + height * Math.exp(-(d * d) / (2 * width * width))); });
  return <RadialLineChart labels={hours} format={(n) => `${n} req/s`} series={[{ name: 'Web', data: day(14, 3.2, 90) }, { name: 'Mobile', data: day(21, 2.4, 70), color: 'text-success' }]} />;
}
```

## Without React

- HTML and htmx: `<bef-radial-line-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/radial-line-chart.json

Source: https://befui.vercel.app/r/radial-line-chart.json (`files[0].content`).

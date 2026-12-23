# Ridgeline chart (`ridgeline-chart`)

> One smooth curve per row, overlapping like mountain ridges on a shared scale. Ridges rise in turn; hover one to bring it forward.

Group: Charts. See it work: https://befui.vercel.app/#/components/ridgeline-chart

## When to use it

- Shows: One curve per row, stacked so they overlap like mountain ridges. All rows share one scale.
- Read it: Each row is one group. A high peak is a busy moment. Look at where each ridge peaks to compare groups. Overlap is on purpose.
- Use it for: Activity by hour for several teams, score distributions per class, seasonality per city.
- Skip it when: Exact values, or more than about 8 rows. For one group use an area chart.

## Add it

```bash
npx github:RandomKid24/befui add ridgeline-chart
```

```tsx
import { RidgelineChart } from '@/components/ui/ridgeline-chart';
```

The file lands in `src/components/ui/ridgeline-chart.tsx`. It comes with: [area-chart](https://befui.vercel.app/r/area-chart.md), [charts](https://befui.vercel.app/r/charts.md).

## Props

### RidgelineChart
Ridgeline chart: one smooth curve per row, stacked so they overlap like mountain ridges (activity by hour per team, score distributions, seasonality per city). All rows share one scale, so heights compare. Ridges rise from their baseline in turn on scroll; hover one to bring it forward.

- `series` (required): `RidgeSeries[]`
- `labels` (required): `string[]`
- `step`: `number`, default `44`
- `className`: `string`

## Types

```ts
interface RidgeSeries {
  name: string;
  data: number[];
  /** Any text color class. Defaults cycle through primary, success, warning, info. */
  color?: string;
}
```

## Example

```tsx
import { RidgelineChart } from '@/components/ui/ridgeline-chart';

export default function RidgelineChartDemo() {
  const hours = Array.from({ length: 24 }, (_, h) => `${h}h`);
  const peak = (center: number, width: number, height: number) => hours.map((_, h) => Math.round(height * Math.exp(-((h - center) ** 2) / (2 * width ** 2)) + 3));
  return (
    <RidgelineChart
      className="w-[38rem] max-w-full"
      labels={hours}
      series={[
        { name: 'Support', data: peak(11, 3, 60) },
        { name: 'Sales', data: peak(14, 2.5, 80) },
        { name: 'Engineering', data: peak(16, 4, 50) },
        { name: 'Ops', data: peak(21, 2, 70) },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-ridgeline-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/ridgeline-chart.json

Source: https://befui.vercel.app/r/ridgeline-chart.json (`files[0].content`).

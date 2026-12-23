# Bullet chart (`bullet-chart`)

> A KPI against its target in one thin row, with shaded bands for poor, ok and good. The bar slides in on scroll.

Group: Charts. See it work: https://befui.vercel.app/#/components/bullet-chart

## When to use it

- Shows: One measure against its target, in a single thin row. It replaces a gauge and uses less space.
- Read it: The dark or colored bar is the actual value. The vertical tick is the target. The shaded bands behind are poor, okay and good ranges. A bar that passes the tick beat the target.
- Use it for: KPIs vs goals: revenue vs quota, uptime vs SLA, NPS vs target.
- Skip it when: A single number with no target or range: use a stat card.

## Add it

```bash
npx github:RandomKid24/befui add bullet-chart
```

```tsx
import { BulletChart } from '@/components/ui/bullet-chart';
```

The file lands in `src/components/ui/bullet-chart.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### BulletChart
Bullet chart: a KPI against its target in one thin row (revenue vs goal, uptime vs SLA, quota attainment). Shaded bands give context, the dark bar is the value, the tick is the target. The bar slides in on scroll.

- `rows` (required): `BulletRow[]`
- `format`: `(n: number) => string`, default `(n) => n.toLocaleString('en-IN')`
- `className`: `string`

## Types

```ts
interface BulletRow {
  label: string;
  value: number;
  target: number;
  /** Three ascending thresholds that shade the background (poor, ok, good), e.g. [50, 80, 100]. Defaults to 60, 85 and 100 percent of the max. */
  ranges?: [number, number, number];
}
```

## Example

```tsx
import { BulletChart } from '@/components/ui/bullet-chart';

export default function BulletChartDemo() {
  return (
    <BulletChart
      className="w-[34rem] max-w-full"
      rows={[
        { label: 'Revenue (₹L)', value: 72, target: 66, ranges: [40, 60, 90] },
        { label: 'New customers', value: 118, target: 150, ranges: [80, 120, 180] },
        { label: 'Uptime (%)', value: 99.94, target: 99.9, ranges: [99, 99.5, 100] },
        { label: 'NPS', value: 41, target: 50, ranges: [20, 40, 70] },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-bullet-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/bullet-chart.json

Source: https://befui.vercel.app/r/bullet-chart.json (`files[0].content`).

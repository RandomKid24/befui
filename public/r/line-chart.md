# Line chart (`line-chart`)

> Multi-series line or area chart in plain SVG with grid, axis labels, legend and a hover readout.

Group: Charts. See it work: https://befui.vercel.app/#/components/line-chart

## When to use it

- Shows: How one or more numbers change over time.
- Read it: Left to right is time. Higher is more. A line going up is growth, down is decline. Hover to read exact values.
- Use it for: Revenue by month, signups by week, anything where the trend matters more than any single point.
- Skip it when: Comparing categories with no time order (use bars), or fewer than 4 points (a stat card says it better).

## Add it

```bash
npx github:RandomKid24/befui add line-chart
```

```tsx
import { LineChart } from '@/components/ui/line-chart';
```

The file lands in `src/components/ui/line-chart.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### LineChart
Multi-series line chart in plain SVG with grid, axis labels and a hover readout. Set `area` to fill under the lines. `labels` are the x-axis names, one per data point. Colors follow text-* classes.

- `series` (required): `LineSeries[]`
- `labels` (required): `string[]`
- `area`: `boolean`, default `false`
- `format`: `(n: number) => string`, default `(n) => String(n)`
- `className`: `string`

## Types

```ts
interface LineSeries {
  name: string;
  data: number[];
  /** Any text color class, e.g. 'text-success'. Defaults cycle through primary, info, success, warning. */
  color?: string;
}
```

## Example

```tsx
import { LineChart } from '@/components/ui/line-chart';

const months = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'];

export default function LineChartDemo() {
  return (
    <div className="grid w-full max-w-2xl gap-8">
      <LineChart
        area
        labels={months}
        format={(n) => `₹${n}L`}
        series={[
          { name: 'Revenue', data: [42, 48, 45, 58, 63, 61, 72] },
          { name: 'Payroll', data: [30, 31, 31, 34, 36, 36, 38], color: 'text-warning' },
          { name: 'Profit', data: [12, 17, 14, 24, 27, 25, 34], color: 'text-success' },
        ]}
      />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-line-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/line-chart.json
- Flutter: `BefLineSeries`, `BefLineChart`, added with `npx github:RandomKid24/befui add line-chart --flutter`

Source: https://befui.vercel.app/r/line-chart.json (`files[0].content`).

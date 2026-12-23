# Combo chart (`combo-chart`)

> Bars, smooth lines and smooth areas on one chart, with an optional second scale on the right. Many values read together; hover a month for all of them.

Group: Charts. See it work: https://befui.vercel.app/#/components/combo-chart

## When to use it

- Shows: Bars, smooth lines and smooth areas drawn together on one chart.
- Read it: Bars show amounts per period, lines show a trend, a shaded area shows a target or range. A line marked with the right-hand scale uses that scale, not the left. Hover a period to read every value; hover a legend name to isolate one series.
- Use it for: Revenue bars with a conversion line, sales against a target, volume and rate over the same months.
- Skip it when: More than about 4 series or 12 periods, or a right-hand scale that confuses readers. Split into two charts.

## Add it

```bash
npx github:RandomKid24/befui add combo-chart
```

```tsx
import { ComboChart } from '@/components/ui/combo-chart';
```

The file lands in `src/components/ui/combo-chart.tsx`. It comes with: [area-chart](https://befui.vercel.app/r/area-chart.md), [charts](https://befui.vercel.app/r/charts.md).

## Props

### ComboChart
Bars, smooth lines and smooth areas on one chart, so many values read together (revenue bars with a conversion line and a target area). Series with `axis: 'right'` use their own scale. Bars grow and lines draw in on scroll; hover a month for every value; hover a legend name to isolate it.

- `series` (required): `ComboSeries[]`
- `labels` (required): `string[]`
- `format`: `(n: number) => string`, default `(n) => String(n)`
- `formatRight`: `(n: number) => string`, default `format`
- `stacked`: `boolean`, default `false`
- `className`: `string`

## Types

```ts
interface ComboSeries {
  name: string;
  data: number[];
  /** How to draw it: columns, a smooth line, or a smooth line with a filled area. */
  type: 'bar' | 'line' | 'area';
  /** 'right' gives it its own scale on the right edge, for a different unit (a percent beside dollars). */
  axis?: 'left' | 'right';
  /** Any text color class, e.g. 'text-success'. Defaults cycle through primary, info, success, warning, destructive. */
  color?: string;
}
```

## Example

```tsx
import { ComboChart } from '@/components/ui/combo-chart';

/** Bars stacked (remove `stacked` for side by side) and smooth lines on one chart. The conversion line uses the right-hand scale. */
export default function ComboChartDemo() {
  return (
    <ComboChart
      className="w-[38rem] max-w-full"
      stacked
      labels={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep']}
      format={(n) => `$${n}k`}
      formatRight={(n) => `${n}%`}
      series={[
        { name: 'Revenue', type: 'bar', data: [42, 48, 45, 58, 63, 60, 72, 78, 85] },
        { name: 'Costs', type: 'bar', data: [30, 33, 35, 38, 41, 44, 46, 49, 52], color: 'text-destructive' },
        { name: 'Target', type: 'area', data: [70, 78, 84, 92, 100, 106, 114, 122, 130], color: 'text-warning' },
        { name: 'Conversion', type: 'line', axis: 'right', data: [2.1, 2.4, 2.2, 2.9, 3.1, 3, 3.6, 3.9, 4.3], color: 'text-success' },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-combo-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/combo-chart.json

Source: https://befui.vercel.app/r/combo-chart.json (`files[0].content`).

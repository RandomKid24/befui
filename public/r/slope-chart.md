# Slope chart (`slope-chart`)

> One line per item between two moments. Steep means big change, crossing means swapped places. Green rose, red fell.

Group: Charts. See it work: https://befui.vercel.app/#/components/slope-chart

## When to use it

- Shows: Each item is one line between two moments in time.
- Read it: Left dots are the earlier value, right dots the later one. A steep line changed a lot, a flat line did not. Green went up, red went down. Crossing lines swapped places.
- Use it for: Before vs after for several items, this year vs last year, survey wave 1 vs wave 2.
- Skip it when: More than about 12 items, or more than two moments. Use a line chart.

## Add it

```bash
npx github:RandomKid24/befui add slope-chart
```

```tsx
import { SlopeChart } from '@/components/ui/slope-chart';
```

The file lands in `src/components/ui/slope-chart.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### SlopeChart
Slope chart: each item is one line between two moments (this year and last, before and after a change). Steep lines changed a lot, flat lines did not, and crossing lines swapped places. Green rose, red fell (flip with `higherIsBetter`). Lines draw in on scroll; hover to isolate one.

- `rows` (required): `SlopeRow[]`
- `fromLabel` (required): `string`
- `toLabel` (required): `string`
- `higherIsBetter`: `boolean`, default `true`
- `format`: `(n: number) => string`, default `(n) => String(n)`
- `className`: `string`

## Types

```ts
interface SlopeRow {
  label: string;
  from: number;
  to: number;
}
```

## Example

```tsx
import { SlopeChart } from '@/components/ui/slope-chart';

export default function SlopeChartDemo() {
  return (
    <SlopeChart
      className="w-[34rem] max-w-full"
      fromLabel="2025"
      toLabel="2026"
      format={(n) => `${n}%`}
      rows={[
        { label: 'Engineering', from: 62, to: 78 }, { label: 'Sales', from: 71, to: 69 }, { label: 'Support', from: 55, to: 74 },
        { label: 'Marketing', from: 68, to: 81 }, { label: 'Finance', from: 80, to: 77 }, { label: 'People', from: 74, to: 74 },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-slope-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/slope-chart.json

Source: https://befui.vercel.app/r/slope-chart.json (`files[0].content`).

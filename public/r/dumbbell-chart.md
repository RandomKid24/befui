# Dumbbell chart (`dumbbell-chart`)

> Change per item as two dots joined by a line: before and after, plan and actual. Green when good, red when bad.

Group: Charts. See it work: https://befui.vercel.app/#/components/dumbbell-chart

## When to use it

- Shows: Change per item, shown as two dots joined by a line.
- Read it: The hollow dot is the earlier value, the filled dot the later one. A longer line means a bigger change. Green means a good change, red a bad one.
- Use it for: Before and after, plan vs actual, this year vs last year across many items.
- Skip it when: More than two moments in time (use lines), or a single item.

## Add it

```bash
npx github:RandomKid24/befui add dumbbell-chart
```

```tsx
import { DumbbellChart } from '@/components/ui/dumbbell-chart';
```

The file lands in `src/components/ui/dumbbell-chart.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### DumbbellChart
Dumbbell chart: the change per item as two dots joined by a line (score before and after, price last year and this year, plan vs actual). The line stretches from the first dot to the second on scroll. Green when the change is good, red when it is bad. `higherIsBetter` decides which direction is good.

- `rows` (required): `DumbbellRow[]`
- `fromLabel`: `string`, default `'Before'`
- `toLabel`: `string`, default `'After'`
- `higherIsBetter`: `boolean`, default `true`
- `format`: `(n: number) => string`, default `(n) => String(n)`
- `className`: `string`

## Types

```ts
interface DumbbellRow {
  label: string;
  from: number;
  to: number;
}
```

## Example

```tsx
import { DumbbellChart } from '@/components/ui/dumbbell-chart';

export default function DumbbellChartDemo() {
  return (
    <DumbbellChart
      className="w-[34rem] max-w-full"
      fromLabel="2025"
      toLabel="2026"
      format={(n) => `${n}%`}
      rows={[
        { label: 'Engineering', from: 62, to: 78 },
        { label: 'Sales', from: 71, to: 69 },
        { label: 'Support', from: 55, to: 74 },
        { label: 'Marketing', from: 68, to: 81 },
        { label: 'Finance', from: 80, to: 77 },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-dumbbell-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/dumbbell-chart.json

Source: https://befui.vercel.app/r/dumbbell-chart.json (`files[0].content`).

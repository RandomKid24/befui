# Pie chart (`pie-chart`)

> Slices of one whole that sweep around on scroll. Hover a slice or legend row and it pulls out.

Group: Charts. See it work: https://befui.vercel.app/#/components/pie-chart

## When to use it

- Shows: One whole divided into slices.
- Read it: A bigger slice is a bigger share. The slices add up to 100%. Hover a slice to pull it out and see the value.
- Use it for: Three to five parts of a whole: plan mix, traffic by source.
- Skip it when: Many slices, similar-sized slices (hard to tell apart), or comparing across several pies. Use a bar chart.

## Add it

```bash
npx github:RandomKid24/befui add pie-chart
```

```tsx
import { PieChart } from '@/components/ui/pie-chart';
```

The file lands in `src/components/ui/pie-chart.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### PieChart
Pie chart: slices of one whole (share of revenue by plan, traffic by source). Slices sweep around on scroll; hover a slice or its legend row and it pulls out. Percentages print on slices big enough to hold them. Keep it to five or six slices; use a bar chart for more.

- `data` (required): `PieSlice[]`
- `size`: `number`, default `220`
- `format`: `(n: number) => string`, default `(n) => n.toLocaleString('en-IN')`
- `className`: `string`

## Types

```ts
interface PieSlice {
  label: string;
  value: number;
  /** Any text color class. Defaults cycle through primary, success, warning, info, destructive. */
  color?: string;
}
```

## Example

```tsx
import { PieChart } from '@/components/ui/pie-chart';

export default function PieChartDemo() {
  return (
    <PieChart
      className="w-[32rem] max-w-full"
      format={(n) => `₹${n}L`}
      data={[{ label: 'Pro plan', value: 48 }, { label: 'Business', value: 31 }, { label: 'Starter', value: 14, color: 'text-warning' }, { label: 'Add-ons', value: 7, color: 'text-info' }]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-pie-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/pie-chart.json

Source: https://befui.vercel.app/r/pie-chart.json (`files[0].content`).

# Butterfly chart (`butterfly-chart`)

> Two bar sets back to back around shared rows, like a population pyramid. Bars grow outward from the middle.

Group: Charts. See it work: https://befui.vercel.app/#/components/butterfly-chart

## When to use it

- Shows: Two sets of bars back to back around a shared list. Also called a population pyramid.
- Read it: The center column names each row. Bars to the left belong to the left group, bars to the right to the right group. Longer is more. Compare the two sides row by row.
- Use it for: Population by age and gender, desktop vs mobile per page, hires and exits per team.
- Skip it when: Groups that are not comparable, or a single group. Use a bar chart.

## Add it

```bash
npx github:RandomKid24/befui add butterfly-chart
```

```tsx
import { ButterflyChart } from '@/components/ui/butterfly-chart';
```

The file lands in `src/components/ui/butterfly-chart.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### ButterflyChart
Butterfly (pyramid) chart: two bar sets back to back around a shared list of rows, so two groups compare row by row (population by age for men and women, hires and exits by team, desktop and mobile by page). Bars grow outward from the middle on scroll; hover a row to read both values.

- `rows` (required): `ButterflyRow[]`
- `leftLabel` (required): `string`
- `rightLabel` (required): `string`
- `format`: `(n: number) => string`, default `(n) => n.toLocaleString('en-IN')`
- `className`: `string`

## Types

```ts
interface ButterflyRow {
  label: string;
  left: number;
  right: number;
}
```

## Example

```tsx
import { ButterflyChart } from '@/components/ui/butterfly-chart';

export default function ButterflyChartDemo() {
  return (
    <ButterflyChart
      className="w-[36rem] max-w-full"
      leftLabel="Mobile"
      rightLabel="Desktop"
      rows={[
        { label: 'Home', left: 5200, right: 3100 }, { label: 'Pricing', left: 3400, right: 4200 }, { label: 'Docs', left: 1800, right: 5600 },
        { label: 'Blog', left: 4100, right: 2300 }, { label: 'Signup', left: 2600, right: 2900 }, { label: 'Settings', left: 700, right: 1900 },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-butterfly-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/butterfly-chart.json

Source: https://befui.vercel.app/r/butterfly-chart.json (`files[0].content`).

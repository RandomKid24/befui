# Rose chart (`rose-chart`)

> Polar area chart: equal-angle petals whose length is the value. Petals bloom from the center in turn; hover one to read it.

Group: Charts. See it work: https://befui.vercel.app/#/components/rose-chart

## When to use it

- Shows: Petals around a circle where the length of each petal is a value. Also called a polar area or Nightingale chart.
- Read it: Each petal is one category, in order around the circle. A longer petal is a bigger value. Length is scaled so area matches the value, so small differences look small.
- Use it for: Seasonal data: sales by month, incidents by hour or weekday.
- Skip it when: Comparing precise values: bars are easier to read. Not for data that has no cycle or order.

## Add it

```bash
npx github:RandomKid24/befui add rose-chart
```

```tsx
import { RoseChart } from '@/components/ui/rose-chart';
```

The file lands in `src/components/ui/rose-chart.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### RoseChart
Rose (polar area) chart: equal-angle petals whose length shows the value (sales by month, incidents by weekday, load by hour). Petals bloom from the center in turn on scroll; hover one to read it in the middle.

- `data` (required): `RoseItem[]`
- `size`: `number`, default `260`
- `format`: `(n: number) => string`, default `(n) => String(n)`
- `className`: `string`

## Types

```ts
interface RoseItem {
  label: string;
  value: number;
  /** Any text color class. Defaults cycle through primary, success, warning, info. */
  color?: string;
}
```

## Example

```tsx
import { RoseChart } from '@/components/ui/rose-chart';

export default function RoseChartDemo() {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const sales = [32, 28, 41, 55, 62, 48, 39, 44, 70, 83, 66, 91];
  return <RoseChart data={months.map((label, i) => ({ label, value: sales[i]!, color: i % 3 === 0 ? 'text-primary' : i % 3 === 1 ? 'text-success' : 'text-info' }))} format={(n) => `₹${n}L`} />;
}
```

## Without React

- HTML and htmx: `<bef-rose-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/rose-chart.json

Source: https://befui.vercel.app/r/rose-chart.json (`files[0].content`).

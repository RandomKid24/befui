# Waffle chart (`waffle-chart`)

> A grid of 100 squares, each one percent of the whole. Squares pop in as a wave; hover a legend row to light up its squares.

Group: Charts. See it work: https://befui.vercel.app/#/components/waffle-chart

## When to use it

- Shows: A grid of 100 squares, each one percent of the whole.
- Read it: Count the squares of one color to read its percent. Easier to feel than a pie: "46 out of 100".
- Use it for: Survey answers, task status, budget split, progress toward a whole.
- Skip it when: More than four or five categories, or values under 1%, which vanish.

## Add it

```bash
npx github:RandomKid24/befui add waffle-chart
```

```tsx
import { WaffleChart } from '@/components/ui/waffle-chart';
```

The file lands in `src/components/ui/waffle-chart.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### WaffleChart
Waffle chart: 100 squares, each one percent of the whole (survey answers, budget split, completion by status). Squares pop in a wave from the top left on scroll; hover a legend row to light up its squares.

- `data` (required): `WaffleItem[]`
- `columns`: `number`, default `10`
- `cell`: `number`, default `22`
- `className`: `string`

## Types

```ts
interface WaffleItem {
  label: string;
  value: number;
  /** Any text color class. Defaults cycle through primary, success, warning, info. */
  color?: string;
}
```

## Example

```tsx
import { WaffleChart } from '@/components/ui/waffle-chart';

export default function WaffleChartDemo() {
  return (
    <WaffleChart
      className="w-[34rem] max-w-full"
      data={[{ label: 'Done', value: 46, color: 'text-success' }, { label: 'In progress', value: 27, color: 'text-primary' }, { label: 'Blocked', value: 9, color: 'text-warning' }, { label: 'To do', value: 18, color: 'text-muted-foreground/40' }]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-waffle-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/waffle-chart.json

Source: https://befui.vercel.app/r/waffle-chart.json (`files[0].content`).

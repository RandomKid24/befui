# Half donut chart (`half-donut-chart`)

> A semicircle split into parts with a total under the arch. Half the height of a donut, so it fits dashboard cards.

Group: Charts. See it work: https://befui.vercel.app/#/components/half-donut-chart

## When to use it

- Shows: A semicircle split into parts, with a total or headline number under the arch.
- Read it: The full arch is the whole (or the maximum if you set one). Each colored arc is one part. An empty stretch at the end is the unused part.
- Use it for: Budget used, storage by file type, seats by group, a dashboard card with little height.
- Skip it when: Many parts, or values that need precise comparison.

## Add it

```bash
npx github:RandomKid24/befui add half-donut-chart
```

```tsx
import { HalfDonutChart } from '@/components/ui/half-donut-chart';
```

The file lands in `src/components/ui/half-donut-chart.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### HalfDonutChart
Half donut: a semicircle split into parts, with the total or a headline number under the arch (budget used, seats by party, storage by type). Takes half the height of a donut, so it fits a dashboard card. Segments sweep across on scroll; hover one to read it in the middle. Pass `max` to leave the rest of the arch empty (used 62 of 100).

- `data` (required): `HalfDonutSegment[]`
- `max`: `number`
- `size`: `number`, default `260`
- `thickness`: `number`, default `22`
- `center`: `React.ReactNode`
- `format`: `(n: number) => string`, default `(n) => n.toLocaleString('en-IN')`
- `className`: `string`

## Types

```ts
interface HalfDonutSegment {
  label: string;
  value: number;
  /** Any text color class. Defaults cycle through primary, success, warning, info. */
  color?: string;
}
```

## Example

```tsx
import { HalfDonutChart } from '@/components/ui/half-donut-chart';

export default function HalfDonutChartDemo() {
  return <HalfDonutChart max={200} format={(n) => `${n} GB`} data={[{ label: 'Documents', value: 62 }, { label: 'Photos', value: 48 }, { label: 'Backups', value: 31, color: 'text-warning' }]} />;
}
```

## Without React

- HTML and htmx: `<bef-half-donut-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/half-donut-chart.json

Source: https://befui.vercel.app/r/half-donut-chart.json (`files[0].content`).

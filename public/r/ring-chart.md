# Ring chart (`ring-chart`)

> Concentric progress rings, one per measure against its own goal (move, exercise, stand). Rings sweep in on scroll.

Group: Charts. See it work: https://befui.vercel.app/#/components/ring-chart

## When to use it

- Shows: Concentric rings, each one a measure against its own goal.
- Read it: A full ring means the goal was reached. The outer ring is the first measure. Hover a legend row to isolate one ring.
- Use it for: Daily activity goals, quota progress for two to four related measures.
- Skip it when: More than four measures, or measures that share one total. Use a bar chart.

## Add it

```bash
npx github:RandomKid24/befui add ring-chart
```

```tsx
import { RingChart } from '@/components/ui/ring-chart';
```

The file lands in `src/components/ui/ring-chart.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### RingChart
Concentric progress rings, one per measure (move, exercise, stand), outermost first. Each ring is its own value against its own goal. Rings sweep in on scroll; hover a legend row to isolate its ring. Two to four rings read best.

- `rings` (required): `Ring[]`
- `size`: `number`, default `200`
- `format`: `(n: number) => string`, default `(n) => String(n)`
- `className`: `string`

## Types

```ts
interface Ring {
  label: string;
  value: number;
  /** The goal; the ring is full at this value. Default 100. */
  max?: number;
  /** Any text color class. Defaults cycle through primary, success, warning, info. */
  color?: string;
}
```

## Example

```tsx
import { RingChart } from '@/components/ui/ring-chart';

export default function RingChartDemo() {
  return (
    <RingChart
      rings={[
        { label: 'Move', value: 420, max: 600, color: 'text-destructive' },
        { label: 'Exercise', value: 24, max: 30, color: 'text-success' },
        { label: 'Stand', value: 7, max: 12, color: 'text-info' },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-ring-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/ring-chart.json

Source: https://befui.vercel.app/r/ring-chart.json (`files[0].content`).

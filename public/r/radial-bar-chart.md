# Radial bar chart (`radial-bar-chart`)

> Concentric rings, one per goal, that sweep in on scroll. Legend hover highlights a ring; the middle takes any content.

Group: Charts. See it work: https://befui.vercel.app/#/components/radial-bar-chart

## When to use it

- Shows: Several progress rings nested inside each other, one ring per goal.
- Read it: A ring is full at the target (100%). A longer arc means closer to the goal. Outer rings are longer, so compare the percentages, not the arc length.
- Use it for: Goals vs target on a dashboard: calls, revenue, tickets closed. Fitness-style activity rings.
- Skip it when: Comparing raw values across rings, or more than five rings.

## Add it

```bash
npx github:RandomKid24/befui add radial-bar-chart
```

```tsx
import { RadialBarChart } from '@/components/ui/radial-bar-chart';
```

The file lands in `src/components/ui/radial-bar-chart.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### RadialBarChart
Concentric rings, one per goal (calls, revenue, tickets against target). Rings sweep in when scrolled into view; hover a legend row to highlight its ring. Put a total or label in `children` to sit in the middle.

- `data` (required): `RadialItem[]`
- `size`: `number`, default `180`
- `thickness`: `number`, default `12`
- `children`: `React.ReactNode`
- `className`: `string`

## Types

```ts
interface RadialItem {
  label: string;
  value: number;
  /** Value that fills the ring. Defaults to 100 (a percent). */
  max?: number;
  /** Any text color class. Defaults cycle through primary, success, warning, info. */
  color?: string;
}
```

## Example

```tsx
import { RadialBarChart } from '@/components/ui/radial-bar-chart';

export default function RadialBarChartDemo() {
  return (
    <RadialBarChart
      className="w-full max-w-sm"
      data={[{ label: 'Revenue', value: 82 }, { label: 'New leads', value: 64 }, { label: 'Tickets closed', value: 91 }, { label: 'NPS', value: 48 }]}
    >
      <div className="grid"><span className="text-2xl font-semibold tabular-nums">71%</span><span className="text-xs text-muted-foreground">of target</span></div>
    </RadialBarChart>
  );
}
```

## Without React

- HTML and htmx: `<bef-radial-bar-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/radial-bar-chart.json

Source: https://befui.vercel.app/r/radial-bar-chart.json (`files[0].content`).

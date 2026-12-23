# Stream chart (`stream-chart`)

> Streamgraph: smooth stacked flows around a center line to show shifts in mix over time. Ripples in from the left; hover a flow to focus it.

Group: Charts. See it work: https://befui.vercel.app/#/components/stream-chart

## When to use it

- Shows: A smooth stacked area drawn around a center line, so shifts in mix stand out. Also called a streamgraph.
- Read it: Each colored flow is a topic. A flow getting thicker means it grew in share. Read the width of a flow, not its height. Hover a flow to isolate it.
- Use it for: Support ticket topics over months, music genres by year, how the mix of anything shifts.
- Skip it when: Reading exact values: flows have no common baseline. Use a stacked area or a table.

## Add it

```bash
npx github:RandomKid24/befui add stream-chart
```

```tsx
import { StreamChart } from '@/components/ui/stream-chart';
```

The file lands in `src/components/ui/stream-chart.tsx`. It comes with: [area-chart](https://befui.vercel.app/r/area-chart.md), [charts](https://befui.vercel.app/r/charts.md).

## Props

### StreamChart
Streamgraph: stacked flows around a center line, so shifts in mix stand out (genres over time, topics in support tickets). Flows ripple in from the left on scroll; hover a flow or its legend entry to bring it forward.

- `series` (required): `StreamSeries[]`
- `labels` (required): `string[]`
- `height`: `number`, default `240`
- `className`: `string`

## Types

```ts
interface StreamSeries {
  name: string;
  data: number[];
  /** Any text color class. Defaults cycle through primary, success, warning, info. */
  color?: string;
}
```

## Example

```tsx
import { StreamChart } from '@/components/ui/stream-chart';

export default function StreamChartDemo() {
  return (
    <StreamChart
      className="w-full max-w-xl"
      labels={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct']}
      series={[
        { name: 'Billing', data: [20, 24, 30, 28, 22, 18, 16, 20, 26, 30] },
        { name: 'Login', data: [12, 14, 13, 18, 26, 34, 30, 22, 16, 14] },
        { name: 'Bugs', data: [8, 10, 14, 20, 24, 22, 28, 34, 30, 24] },
        { name: 'How-to', data: [14, 12, 11, 10, 12, 14, 16, 18, 20, 22] },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-stream-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/stream-chart.json

Source: https://befui.vercel.app/r/stream-chart.json (`files[0].content`).

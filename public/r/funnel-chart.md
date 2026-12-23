# Funnel chart (`funnel-chart`)

> Conversion funnel with a bar per stage and the step-to-step rate.

Group: Charts. See it work: https://befui.vercel.app/#/components/funnel-chart

## When to use it

- Shows: How many people drop off at each step of a process.
- Read it: Each bar is a step, widest first. The gap between two bars is the drop-off. The percentage is how many made it from the step before.
- Use it for: Signup flow, sales pipeline, checkout steps.
- Skip it when: Steps that are not in order, or processes where people can skip steps.

## Add it

```bash
npx github:RandomKid24/befui add funnel-chart
```

```tsx
import { FunnelChart } from '@/components/ui/funnel-chart';
```

The file lands in `src/components/ui/funnel-chart.tsx`.

## Props

### FunnelChart
Conversion funnel: one centered bar per stage, narrowing as values drop, with the share of the first stage and the step-to-step rate.

- `stages` (required): `{ label: string; value: number }[]`
- `format`: `(n: number) => string`, default `(n) => n.toLocaleString('en-IN')`
- `dropoff`: `boolean`, default `false`
- `className`: `string`

## Example

```tsx
import { FunnelChart } from '@/components/ui/funnel-chart';

export default function FunnelChartDemo() {
  return <FunnelChart className="max-w-xl" dropoff stages={[{ label: 'Visitors', value: 48200 }, { label: 'Sign-ups', value: 9640 }, { label: 'Qualified', value: 3120 }, { label: 'Demo booked', value: 1210 }, { label: 'Won', value: 340 }]} />;
}
```

## Without React

- HTML and htmx: `<bef-funnel-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/funnel-chart.json
- Flutter: `BefFunnelStage`, `BefFunnelChart`, added with `npx github:RandomKid24/befui add funnel-chart --flutter`

Source: https://befui.vercel.app/r/funnel-chart.json (`files[0].content`).

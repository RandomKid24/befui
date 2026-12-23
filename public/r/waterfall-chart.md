# Waterfall chart (`waterfall-chart`)

> How a start number becomes an end number: green adds, red subtracts, blue totals. Bars drop in one after another with connector lines.

Group: Charts. See it work: https://befui.vercel.app/#/components/waterfall-chart

## When to use it

- Shows: How a starting number turns into an ending number through a series of ups and downs.
- Read it: Blue bars are totals. Green floats up from the previous level (an increase), red floats down (a decrease). Each step starts where the last one ended, joined by a thin line.
- Use it for: Revenue to profit, cash flow, headcount changes, budget variance.
- Skip it when: More than about 10 steps, or data with no meaningful running total.

## Add it

```bash
npx github:RandomKid24/befui add waterfall-chart
```

```tsx
import { WaterfallChart } from '@/components/ui/waterfall-chart';
```

The file lands in `src/components/ui/waterfall-chart.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### WaterfallChart
Waterfall: how a starting number becomes an ending one (revenue to profit, headcount change, cash flow). Steps are green when they add, red when they subtract, and blue for totals. Bars drop in one after another and the connector lines draw between them.

- `steps` (required): `WaterfallStep[]`
- `height`: `number`, default `260`
- `format`: `(n: number) => string`, default `(n) => n.toLocaleString('en-IN')`
- `className`: `string`

## Types

```ts
interface WaterfallStep {
  label: string;
  /** Change for a normal step; the running total for a `total` step. */
  value: number;
  /** A subtotal or final bar that starts at zero. */
  total?: boolean;
}
```

## Example

```tsx
import { WaterfallChart } from '@/components/ui/waterfall-chart';

export default function WaterfallChartDemo() {
  return (
    <WaterfallChart
      className="w-[36rem] max-w-full"
      format={(n) => `₹${n}L`}
      steps={[
        { label: 'Revenue', value: 120, total: true },
        { label: 'COGS', value: -42 },
        { label: 'Gross', value: 78, total: true },
        { label: 'Payroll', value: -31 },
        { label: 'Marketing', value: -12 },
        { label: 'Grants', value: 6 },
        { label: 'Tax', value: -9 },
        { label: 'Profit', value: 32, total: true },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-waterfall-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/waterfall-chart.json

Source: https://befui.vercel.app/r/waterfall-chart.json (`files[0].content`).

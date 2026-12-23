# Pareto chart (`pareto-chart`)

> Causes sorted by size as bars plus a running-total line with an 80% mark. Shows which few causes matter most.

Group: Charts. See it work: https://befui.vercel.app/#/components/pareto-chart

## When to use it

- Shows: Causes sorted biggest to smallest as bars, plus a running-total line.
- Read it: Read the bars left to right: the biggest cause first. The line shows the running percent of the total. Where it crosses the dashed 80% line is how many causes make up most of the problem.
- Use it for: Finding the few causes behind most defects, tickets or costs (the 80/20 rule).
- Skip it when: Items that are not causes of one total, or fewer than five items.

## Add it

```bash
npx github:RandomKid24/befui add pareto-chart
```

```tsx
import { ParetoChart } from '@/components/ui/pareto-chart';
```

The file lands in `src/components/ui/pareto-chart.tsx`. It comes with: [area-chart](https://befui.vercel.app/r/area-chart.md), [charts](https://befui.vercel.app/r/charts.md).

## Props

### ParetoChart
Pareto chart: causes sorted from biggest to smallest as bars, with a running-total line on top. It shows whether a few causes make most of the problem (the 80/20 rule): where the line crosses the dashed 80% mark is how many causes matter. Pass items in any order; they are sorted for you. Bars rise, then the line draws across.

- `items` (required): `{ label: string; value: number }[]`
- `format`: `(n: number) => string`, default `(n) => n.toLocaleString('en-IN')`
- `className`: `string`

## Example

```tsx
import { ParetoChart } from '@/components/ui/pareto-chart';

export default function ParetoChartDemo() {
  return (
    <ParetoChart
      className="w-[36rem] max-w-full"
      items={[
        { label: 'Login', value: 142 }, { label: 'Billing', value: 96 }, { label: 'Slow', value: 61 }, { label: 'Export', value: 28 },
        { label: 'Mobile', value: 17 }, { label: 'Search', value: 11 }, { label: 'Other', value: 9 },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-pareto-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/pareto-chart.json

Source: https://befui.vercel.app/r/pareto-chart.json (`files[0].content`).

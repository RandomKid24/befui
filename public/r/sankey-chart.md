# Sankey chart (`sankey-chart`)

> Flow diagram where ribbon width is the amount: traffic to page to outcome, budget to team. Ribbons draw in; hover follows a flow.

Group: Charts. See it work: https://befui.vercel.app/#/components/sankey-chart

## When to use it

- Shows: How a quantity flows and splits between stages. The thicker the ribbon, the more flows through it.
- Read it: Read left to right. A node is a stage; each ribbon is a path from one stage to the next, with width equal to the amount. Hover a node to follow where its amount goes.
- Use it for: Traffic source to page to signup, budget to team to project, energy or money flows.
- Skip it when: Cycles (flows that loop back), or very many nodes. Keep it to about 10 nodes.

## Add it

```bash
npx github:RandomKid24/befui add sankey-chart
```

```tsx
import { SankeyChart } from '@/components/ui/sankey-chart';
```

The file lands in `src/components/ui/sankey-chart.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### SankeyChart
Sankey flow diagram: how a quantity splits and merges across stages (traffic source to page to outcome, budget to team to project). Columns are worked out from the links. Ribbons draw in left to right on scroll; hover a node or ribbon to follow its flow.

- `nodes` (required): `SankeyNode[]`
- `links` (required): `SankeyLink[]`
- `height`: `number`, default `300`
- `format`: `(n: number) => string`, default `(n) => n.toLocaleString('en-IN')`
- `className`: `string`

## Types

```ts
interface SankeyNode {
  id: string;
  label?: string;
  /** Any text color class. Defaults cycle through primary, success, warning, info. */
  color?: string;
}

interface SankeyLink {
  source: string;
  target: string;
  value: number;
}
```

## Example

```tsx
import { SankeyChart } from '@/components/ui/sankey-chart';

export default function SankeyChartDemo() {
  return (
    <SankeyChart
      className="w-[42rem] max-w-full"
      nodes={[
        { id: 'search', label: 'Search' }, { id: 'social', label: 'Social', color: 'text-success' }, { id: 'email', label: 'Email', color: 'text-warning' },
        { id: 'home', label: 'Home' }, { id: 'pricing', label: 'Pricing', color: 'text-info' }, { id: 'docs', label: 'Docs', color: 'text-success' },
        { id: 'signup', label: 'Signed up', color: 'text-success' }, { id: 'left', label: 'Left', color: 'text-destructive' },
      ]}
      links={[
        { source: 'search', target: 'home', value: 320 }, { source: 'search', target: 'docs', value: 210 },
        { source: 'social', target: 'home', value: 180 }, { source: 'social', target: 'pricing', value: 90 },
        { source: 'email', target: 'pricing', value: 140 }, { source: 'email', target: 'home', value: 40 },
        { source: 'home', target: 'signup', value: 120 }, { source: 'home', target: 'left', value: 420 },
        { source: 'pricing', target: 'signup', value: 110 }, { source: 'pricing', target: 'left', value: 120 },
        { source: 'docs', target: 'signup', value: 60 }, { source: 'docs', target: 'left', value: 150 },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-sankey-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/sankey-chart.json

Source: https://befui.vercel.app/r/sankey-chart.json (`files[0].content`).

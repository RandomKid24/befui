# Marimekko chart (`marimekko-chart`)

> Stacked 100% bars whose widths also mean something: column width is group size, block height is mix. Columns grow up on scroll.

Group: Charts. See it work: https://befui.vercel.app/#/components/marimekko-chart

## When to use it

- Shows: Stacked 100% bars where the width of each column is also data. Also called a mosaic or Mekko chart.
- Read it: Column width is how big that group is. Block height is the mix inside it. A block's area is its share of everything. Hover a block for both percentages.
- Use it for: Market share by region (wide regions are bigger markets), plan mix per customer segment.
- Skip it when: More than five blocks per column, or when widths do not carry meaning: use a stacked bar chart.

## Add it

```bash
npx github:RandomKid24/befui add marimekko-chart
```

```tsx
import { MarimekkoChart } from '@/components/ui/marimekko-chart';
```

The file lands in `src/components/ui/marimekko-chart.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### MarimekkoChart
Marimekko (mosaic) chart: stacked 100% bars whose widths also mean something. Column width is the size of the group, segment height is its mix (market share by region where wide regions are bigger markets, plan mix per segment). Columns grow up from the bottom on scroll; hover a block for its numbers.

- `columns` (required): `{ label: string; values: Record<string, number> }[]`
- `keys` (required): `MarimekkoKey[]`
- `format`: `(n: number) => string`, default `(n) => n.toLocaleString('en-IN')`
- `className`: `string`

## Types

```ts
interface MarimekkoKey {
  key: string;
  label: string;
  /** Any text color class. Defaults cycle through primary, success, warning, info. */
  color?: string;
}
```

## Example

```tsx
import { MarimekkoChart } from '@/components/ui/marimekko-chart';

export default function MarimekkoChartDemo() {
  return (
    <MarimekkoChart
      className="w-[36rem] max-w-full"
      format={(n) => `₹${n}L`}
      keys={[{ key: 'pro', label: 'Pro' }, { key: 'biz', label: 'Business', color: 'text-success' }, { key: 'starter', label: 'Starter', color: 'text-warning' }]}
      columns={[
        { label: 'North', values: { pro: 40, biz: 30, starter: 10 } },
        { label: 'West', values: { pro: 55, biz: 50, starter: 20 } },
        { label: 'South', values: { pro: 30, biz: 20, starter: 25 } },
        { label: 'East', values: { pro: 10, biz: 8, starter: 12 } },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-marimekko-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/marimekko-chart.json

Source: https://befui.vercel.app/r/marimekko-chart.json (`files[0].content`).

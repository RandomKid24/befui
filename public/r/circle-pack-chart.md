# Circle pack chart (`circle-pack-chart`)

> One bubble per item, area by value, packed into a cluster. Bubbles pop out from the center biggest first; hover for the share.

Group: Charts. See it work: https://befui.vercel.app/#/components/circle-pack-chart

## When to use it

- Shows: Bubbles packed together, one per item, where the area of each bubble is its value.
- Read it: A bigger bubble is a bigger value. Biggest sits in the middle. Compare areas, not widths. Hover a bubble for its exact share.
- Use it for: Users by country, revenue by customer, tags by use: lots of items with a few giants and a long tail.
- Skip it when: Close values (people misjudge circle area) and anything that needs an order. A lollipop or bar chart ranks better.

## Add it

```bash
npx github:RandomKid24/befui add circle-pack-chart
```

```tsx
import { CirclePackChart } from '@/components/ui/circle-pack-chart';
```

The file lands in `src/components/ui/circle-pack-chart.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### CirclePackChart
Circle packing: one bubble per item, area proportional to value, squeezed together into one cluster (users by country, revenue by customer, tags by use). Bubbles pop out from the center biggest first on scroll; hover one to read its label and share. Fills the width you give it.

- `items` (required): `PackItem[]`
- `height`: `number`, default `320`
- `format`: `(n: number) => string`, default `(n) => n.toLocaleString('en-IN')`
- `className`: `string`

## Types

```ts
interface PackItem {
  label: string;
  value: number;
  /** Any text color class. Defaults cycle through primary, success, warning, info, destructive. */
  color?: string;
}
```

## Example

```tsx
import { CirclePackChart } from '@/components/ui/circle-pack-chart';

export default function CirclePackChartDemo() {
  return (
    <CirclePackChart
      className="w-[34rem] max-w-full"
      items={[
        { label: 'India', value: 4200 }, { label: 'USA', value: 2600 }, { label: 'UAE', value: 1500 }, { label: 'UK', value: 1200 },
        { label: 'Germany', value: 800 }, { label: 'Singapore', value: 700 }, { label: 'Canada', value: 520 }, { label: 'Brazil', value: 380 },
        { label: 'Japan', value: 300 }, { label: 'Kenya', value: 160 }, { label: 'Chile', value: 90 },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-circle-pack-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/circle-pack-chart.json

Source: https://befui.vercel.app/r/circle-pack-chart.json (`files[0].content`).

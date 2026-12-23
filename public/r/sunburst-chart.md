# Sunburst chart (`sunburst-chart`)

> A hierarchy as concentric rings: each ring splits its parent. Rings sweep outward; hover a slice to light up its parents and children.

Group: Charts. See it work: https://befui.vercel.app/#/components/sunburst-chart

## When to use it

- Shows: A hierarchy drawn as rings. The center is the whole, and each ring out splits the one inside it.
- Read it: Angle (how far around) is the size. Each ring is one level deeper. A slice and its children sit directly on top of each other. Hover to highlight a slice with its parents and children.
- Use it for: Spend by team then project, files by folder, categories and subcategories.
- Skip it when: Deep or lopsided trees, and when comparing exact values. A treemap or table is easier.

## Add it

```bash
npx github:RandomKid24/befui add sunburst-chart
```

```tsx
import { SunburstChart } from '@/components/ui/sunburst-chart';
```

The file lands in `src/components/ui/sunburst-chart.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### SunburstChart
Sunburst: a hierarchy as concentric rings, the center is the whole and each ring splits its parent (spend by team and project, files by folder). Rings sweep outward on scroll; hover a slice to light up its parents and children and read it in the middle.

- `data` (required): `SunburstNode[]`
- `size`: `number`, default `300`
- `format`: `(n: number) => string`, default `(n) => n.toLocaleString('en-IN')`
- `className`: `string`

## Types

```ts
interface SunburstNode {
  label: string;
  /** Leaf value. Parents add up their children, so leave it off for a node with `children`. */
  value?: number;
  children?: SunburstNode[];
}
```

## Example

```tsx
import { SunburstChart } from '@/components/ui/sunburst-chart';

export default function SunburstChartDemo() {
  return (
    <SunburstChart
      format={(n) => `₹${(n / 100000).toFixed(1)}L`}
      data={[
        { label: 'Engineering', children: [{ label: 'Web', children: [{ label: 'Frontend', value: 2200000 }, { label: 'Backend', value: 1800000 }] }, { label: 'Mobile', value: 3000000 }, { label: 'Infra', value: 2000000 }] },
        { label: 'Sales', children: [{ label: 'India', value: 3000000 }, { label: 'Middle East', value: 2000000 }] },
        { label: 'People', children: [{ label: 'Hiring', value: 900000 }, { label: 'Benefits', value: 600000 }] },
        { label: 'Marketing', children: [{ label: 'Paid', value: 1500000 }, { label: 'Content', value: 900000 }] },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-sunburst-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/sunburst-chart.json

Source: https://befui.vercel.app/r/sunburst-chart.json (`files[0].content`).

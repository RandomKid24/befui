# Treemap (`treemap`)

> Tiles sized by value, packed to stay square. Budget by team, revenue by product. Spring in on scroll; hover lifts one tile and dims the rest.

Group: Charts. See it work: https://befui.vercel.app/#/components/treemap

## When to use it

- Shows: A whole split into rectangles, where area is the amount.
- Read it: A bigger rectangle is a bigger share. Rectangles are sorted biggest first from the top left. Hover for the exact value and percent.
- Use it for: Budget by team, revenue by product, disk space by folder.
- Skip it when: Comparing close values: area is hard to judge. Use bars. Also not for negative numbers.

## Add it

```bash
npx github:RandomKid24/befui add treemap
```

```tsx
import { Treemap } from '@/components/ui/treemap';
```

The file lands in `src/components/ui/treemap.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### Treemap
Treemap: one tile per item, area proportional to value (budget by team, revenue by product, disk by folder). Tiles spring in from the center on scroll; hover lifts one and dims the rest. Give it a height, it fills the width.

- `items` (required): `TreemapItem[]`
- `height`: `number`, default `280`
- `format`: `(n: number) => string`, default `(n) => n.toLocaleString('en-IN')`
- `className`: `string`

## Types

```ts
interface TreemapItem {
  label: string;
  value: number;
  /** Any text color class. Defaults cycle through primary, success, warning, info. */
  color?: string;
}
```

## Example

```tsx
import { Treemap } from '@/components/ui/treemap';

export default function TreemapDemo() {
  return (
    <Treemap
      className="w-[36rem] max-w-full"
      format={(n) => `₹${(n / 100000).toFixed(1)}L`}
      items={[
        { label: 'Engineering', value: 9000000 },
        { label: 'Sales', value: 5300000, color: 'text-success' },
        { label: 'Marketing', value: 3200000, color: 'text-warning' },
        { label: 'Operations', value: 2600000, color: 'text-info' },
        { label: 'People', value: 1500000 },
        { label: 'Finance', value: 1100000, color: 'text-success' },
        { label: 'Legal', value: 600000, color: 'text-warning' },
        { label: 'IT', value: 450000, color: 'text-info' },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-treemap>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/treemap.json

Source: https://befui.vercel.app/r/treemap.json (`files[0].content`).

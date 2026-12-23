# Chord chart (`chord-chart`)

> Flow between every pair of items around a circle. Arcs sweep in, then ribbons fade in; hover an item to keep only its ribbons.

Group: Charts. See it work: https://befui.vercel.app/#/components/chord-chart

## When to use it

- Shows: How much flows between every pair of items, drawn around a circle.
- Read it: Each arc on the ring is one item. A ribbon joining two arcs is the flow between them. A wider ribbon is more flow. Hover an item to keep only its ribbons.
- Use it for: Migration between cities, messages between teams, trades between desks.
- Skip it when: More than about 10 items (it turns into a tangle), or when direction matters a lot. A sankey shows direction better.

## Add it

```bash
npx github:RandomKid24/befui add chord-chart
```

```tsx
import { ChordChart } from '@/components/ui/chord-chart';
```

The file lands in `src/components/ui/chord-chart.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### ChordChart
Chord diagram: how much flows between every pair of items around a circle (migration between cities, messages between teams, trades between desks). `matrix[i][j]` is the amount from i to j. Arcs sweep in, then ribbons fade in; hover an item to keep only its ribbons.

- `labels` (required): `string[]`
- `matrix` (required): `number[][]`
- `size`: `number`, default `320`
- `format`: `(n: number) => string`, default `(n) => String(n)`
- `className`: `string`

## Example

```tsx
import { ChordChart } from '@/components/ui/chord-chart';

export default function ChordChartDemo() {
  return (
    <ChordChart
      size={340}
      labels={['Pune', 'Mumbai', 'Delhi', 'Bengaluru', 'Chennai']}
      matrix={[
        [0, 120, 40, 60, 20],
        [110, 0, 70, 50, 30],
        [30, 80, 0, 90, 25],
        [70, 40, 100, 0, 85],
        [15, 35, 20, 95, 0],
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-chord-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/chord-chart.json

Source: https://befui.vercel.app/r/chord-chart.json (`files[0].content`).

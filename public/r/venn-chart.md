# Venn chart (`venn-chart`)

> Two or three overlapping circles with a count in every region: who is in one group, who is in several.

Group: Charts. See it work: https://befui.vercel.app/#/components/venn-chart

## When to use it

- Shows: Overlapping circles showing what groups share. Two or three sets.
- Read it: Each circle is a group. The number where circles overlap is how many are in both groups. The number in the part of a circle that does not overlap is those in only that group.
- Use it for: Customers on web, app or both; skills shared between teams; audience overlap.
- Skip it when: More than three groups (circles cannot show every overlap). Use an upset plot or a table. Circle sizes here do not scale with the counts.

## Add it

```bash
npx github:RandomKid24/befui add venn-chart
```

```tsx
import { VennChart } from '@/components/ui/venn-chart';
```

The file lands in `src/components/ui/venn-chart.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### VennChart
Venn diagram for two or three groups: who is in one, who is in both (customers on web, on mobile, on both; skills shared between teams). `sets` names the groups. `values` counts each region, keyed by the group ids joined with "+": { a: 120, b: 90, 'a+b': 40 }. Circles slide together on scroll; hover a group to light up its whole circle and see its total.

- `sets` (required): `{ id: string; label: string; color?: string }[]`
- `values` (required): `Record<string, number>`
- `size`: `number`, default `300`
- `className`: `string`

## Example

```tsx
import { VennChart } from '@/components/ui/venn-chart';

export default function VennChartDemo() {
  return (
    <VennChart
      sets={[{ id: 'web', label: 'Web users' }, { id: 'app', label: 'App users' }, { id: 'api', label: 'API users' }]}
      values={{ web: 420, app: 310, api: 90, 'web+app': 180, 'web+api': 40, 'app+api': 35, 'web+app+api': 22 }}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-venn-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/venn-chart.json

Source: https://befui.vercel.app/r/venn-chart.json (`files[0].content`).

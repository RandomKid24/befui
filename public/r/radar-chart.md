# Radar chart (`radar-chart`)

> Spider chart for several scores on the same axes: a pentagon with five, a hexagon with six. Shapes grow from the center on scroll; hover a legend name to highlight a series.

Group: Charts. See it work: https://befui.vercel.app/#/components/radar-chart

## When to use it

- Shows: Several scores for one thing on the same scale, drawn as a polygon. With five axes it is a pentagon, with six a hexagon. Also called a spider or web chart.
- Read it: Each spoke is one skill or measure; the further the corner from the center, the higher the score. A big, even shape is well rounded; a lopsided shape has a weak spot. Compare shapes, not exact numbers.
- Use it for: Skill profiles, team reviews, product vs competitor on 5 to 8 qualities, player stats.
- Skip it when: Axes that are not on the same scale, more than 8 axes, or more than 3 shapes at once. Use bars when exact comparison matters.

## Add it

```bash
npx github:RandomKid24/befui add radar-chart
```

```tsx
import { RadarChart } from '@/components/ui/radar-chart';
```

The file lands in `src/components/ui/radar-chart.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### RadarChart
Spider chart in plain SVG (a pentagon with five axes, a hexagon with six). Shapes grow out from the center on scroll. `axes` names the spokes; each series has one value per axis, 0 to `max`. Hover a series name to highlight it.

- `axes` (required): `string[]`
- `series` (required): `RadarSeries[]`
- `max`: `number`, default `100`
- `rings`: `number`, default `4`
- `size`: `number`, default `280`
- `className`: `string`

## Types

```ts
interface RadarSeries {
  name: string;
  values: number[];
  color?: string;
}
```

## Example

```tsx
import { RadarChart } from '@/components/ui/radar-chart';

/** Five axes make a pentagon; add or remove an axis and the shape follows. */
export default function RadarChartDemo() {
  return (
    <RadarChart
      axes={['Delivery', 'Quality', 'Communication', 'Ownership', 'Teamwork']}
      series={[
        { name: 'Aarav', values: [88, 82, 70, 90, 76] },
        { name: 'Team average', values: [72, 74, 78, 68, 80] },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-radar-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/radar-chart.json
- Flutter: `BefRadarSeries`, `BefRadarChart`, added with `npx github:RandomKid24/befui add radar-chart --flutter`

Source: https://befui.vercel.app/r/radar-chart.json (`files[0].content`).

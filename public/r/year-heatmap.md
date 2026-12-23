# Year heatmap (`year-heatmap`)

> A whole year as small squares, one per day, columns are weeks (the GitHub contributions graph), tinted in five steps by value.

Group: Charts. See it work: https://befui.vercel.app/#/components/year-heatmap

## When to use it

- Shows: One small square per day of the year, laid out in columns of weeks, tinted by how much happened.
- Read it: Darker means more. Read across to see busy and quiet stretches, down a column for the shape of one week. Hover a square for the day and its number.
- Use it for: Activity, contributions, habits, support load or sales across a whole year.
- Skip it when: Short ranges (use the heat calendar for one month) or values that need exact reading.

## Add it

```bash
npx github:RandomKid24/befui add year-heatmap
```

```tsx
import { YearHeatmap } from '@/components/ui/year-heatmap';
```

The file lands in `src/components/ui/year-heatmap.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### YearHeatmap
A whole year as a grid of small squares, one per day, columns are weeks (the GitHub contributions graph). Squares are tinted in five steps by `values` (a map of `YYYY-MM-DD` to a number). Hover a day for its value; squares fade in left to right.

- `year` (required): `number`
- `values` (required): `Record<string, number>`
- `unit`: `string`, default `'contributions'`
- `weekStartsOn`: `0 | 1`, default `0`
- `onSelect`: `(date: string) => void`
- `className`: `string`

## Example

```tsx
import { YearHeatmap } from '@/components/ui/year-heatmap';

// Deterministic pseudo-random so the demo looks the same every time.
const rnd = (i: number) => { const x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x); };
const values: Record<string, number> = {};
for (let i = 0; i < 365; i++) {
  const d = new Date(2026, 0, 1 + i);
  const weekend = d.getDay() === 0 || d.getDay() === 6;
  const v = Math.floor(rnd(i) ** 2 * (weekend ? 4 : 14));
  if (v) values[`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`] = v;
}

export default function YearHeatmapDemo() {
  return <YearHeatmap className="w-[56rem] max-w-full" year={2026} values={values} unit="commits" />;
}
```

## Without React

- HTML and htmx: `<bef-year-heatmap>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/year-heatmap.json

Source: https://befui.vercel.app/r/year-heatmap.json (`files[0].content`).

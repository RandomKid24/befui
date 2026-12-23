# Punch card chart (`punch-card-chart`)

> A grid of dots where dot size is the value, like commits by weekday and hour. Dots pop in on a diagonal wave.

Group: Charts. See it work: https://befui.vercel.app/#/components/punch-card-chart

## When to use it

- Shows: A grid of dots where the size of a dot is the value.
- Read it: Find a row and a column; a bigger dot where they meet is a bigger value. Look for rows or columns with big dots in a line.
- Use it for: Commits by weekday and hour, tickets by day and shift, orders by slot. Smaller grids than a heatmap.
- Skip it when: Large grids over about 10 by 24, where dots blur together. Use a matrix heatmap.

## Add it

```bash
npx github:RandomKid24/befui add punch-card-chart
```

```tsx
import { PunchCardChart } from '@/components/ui/punch-card-chart';
```

The file lands in `src/components/ui/punch-card-chart.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### PunchCardChart
Punch card: a grid of dots where the size of each dot is the value (commits by weekday and hour, tickets by day and shift, orders by slot). Easier to compare sizes than shades, so it suits a small grid. Dots pop in on a diagonal wave on scroll; hover one for its row, column and value. `values[row][col]`. Colored with a text-* class (default primary).

- `rows` (required): `string[]`
- `cols` (required): `string[]`
- `values` (required): `number[][]`
- `color`: `string`, default `'text-primary'`
- `format`: `(n: number) => string`, default `(n) => String(n)`
- `className`: `string`

## Example

```tsx
import { PunchCardChart } from '@/components/ui/punch-card-chart';

const rows = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const cols = ['6a', '8a', '10a', '12p', '2p', '4p', '6p', '8p', '10p'];
const values = rows.map((_, r) => cols.map((_, c) => Math.max(0, Math.round((r > 4 ? 4 : 18) * (1 + Math.sin((c + 1) * 0.9) * 0.9) + ((r * 5 + c * 11) % 7) - 3))));

export default function PunchCardChartDemo() {
  return <PunchCardChart className="w-[34rem] max-w-full" rows={rows} cols={cols} values={values} format={(n) => `${n} commits`} />;
}
```

## Without React

- HTML and htmx: `<bef-punch-card-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/punch-card-chart.json

Source: https://befui.vercel.app/r/punch-card-chart.json (`files[0].content`).

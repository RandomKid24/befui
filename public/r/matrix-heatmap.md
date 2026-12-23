# Matrix heatmap (`matrix-heatmap`)

> Rows by columns shaded by value: traffic by hour and weekday, cohort retention. Cells fade in as a wave; hover lights up the row and column.

Group: Charts. See it work: https://befui.vercel.app/#/components/matrix-heatmap

## When to use it

- Shows: A grid where the color of each cell shows a value: rows by columns.
- Read it: Find a row and a column, read the cell where they meet. Darker or brighter means a bigger number. Look for bright clusters and dark gaps.
- Use it for: Traffic by hour and weekday, cohort retention by month, errors by service and day.
- Skip it when: When you need to compare exact values (colors are hard to compare closely), or hundreds of rows. Turn on showValues to print the numbers.

## Add it

```bash
npx github:RandomKid24/befui add matrix-heatmap
```

```tsx
import { MatrixHeatmap } from '@/components/ui/matrix-heatmap';
```

The file lands in `src/components/ui/matrix-heatmap.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### MatrixHeatmap
Grid heatmap: rows by columns, each cell shaded by its value (traffic by hour and weekday, cohort retention, error counts). Cells fade in on a diagonal wave when scrolled into view. Hover a cell to light up its row and column and read the value. `values[row][col]`. Set `showValues` to print numbers in the cells. Colored with a text-* class (default primary).

- `rows` (required): `string[]`
- `cols` (required): `string[]`
- `values` (required): `number[][]`
- `showValues`: `boolean`, default `false`
- `format`: `(n: number) => string`, default `(n) => String(n)`
- `color`: `string`, default `'text-primary'`
- `className`: `string`

## Example

```tsx
import { MatrixHeatmap } from '@/components/ui/matrix-heatmap';

const rows = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const cols = ['6a', '8a', '10a', '12p', '2p', '4p', '6p', '8p', '10p'];
// Busy weekday mid-mornings and afternoons, quiet weekends.
const values = rows.map((_, r) => cols.map((_, c) => Math.round((r > 4 ? 6 : 20) * (1 + Math.sin((c + 1) * 0.9) * 0.8) + ((r * 7 + c * 13) % 9))));

export default function MatrixHeatmapDemo() {
  return <MatrixHeatmap className="w-full max-w-xl" rows={rows} cols={cols} values={values} showValues format={(n) => String(Math.max(0, n))} />;
}
```

## Without React

- HTML and htmx: `<bef-matrix-heatmap>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/matrix-heatmap.json

Source: https://befui.vercel.app/r/matrix-heatmap.json (`files[0].content`).

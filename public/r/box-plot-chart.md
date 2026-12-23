# Box plot chart (`box-plot-chart`)

> Spread per group: box for the middle half, median line, whiskers and outlier dots. Boxes open from the median; hover for the five numbers.

Group: Charts. See it work: https://befui.vercel.app/#/components/box-plot-chart

## When to use it

- Shows: The spread of values in each group, in five numbers: lowest, lower quarter, median, upper quarter, highest.
- Read it: The line in the box is the median (the typical value). The box covers the middle half of the data. The whiskers reach the lowest and highest normal values. Dots are outliers. A tall box means the values vary a lot.
- Use it for: Response time per endpoint, salary per level, delivery days per carrier.
- Skip it when: Audiences who do not know statistics (add a short caption), or very small groups of fewer than 5 values.

## Add it

```bash
npx github:RandomKid24/befui add box-plot-chart
```

```tsx
import { BoxPlotChart } from '@/components/ui/box-plot-chart';
```

The file lands in `src/components/ui/box-plot-chart.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### BoxPlotChart
Box plot: the spread of a value per group (response time per endpoint, salary per level, delivery days per carrier). Box is the middle half, line is the median, whiskers reach min and max. Boxes open from their median in turn on scroll; hover a group for its five numbers.

- `groups` (required): `BoxGroup[]`
- `format`: `(n: number) => string`, default `(n) => String(n)`
- `className`: `string`

## Types

```ts
interface BoxGroup {
  label: string;
  min: number;
  q1: number;
  median: number;
  q3: number;
  max: number;
  /** Values beyond the whiskers, drawn as dots. */
  outliers?: number[];
}
```

## Example

```tsx
import { BoxPlotChart } from '@/components/ui/box-plot-chart';

export default function BoxPlotChartDemo() {
  return (
    <BoxPlotChart
      className="w-[36rem] max-w-full"
      format={(n) => `${n}ms`}
      groups={[
        { label: '/login', min: 40, q1: 70, median: 95, q3: 130, max: 190, outliers: [260, 310] },
        { label: '/search', min: 90, q1: 140, median: 210, q3: 320, max: 480, outliers: [620] },
        { label: '/orders', min: 60, q1: 110, median: 150, q3: 190, max: 260 },
        { label: '/export', min: 300, q1: 520, median: 740, q3: 980, max: 1400, outliers: [1750] },
        { label: '/health', min: 8, q1: 12, median: 15, q3: 19, max: 28 },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-box-plot-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/box-plot-chart.json

Source: https://befui.vercel.app/r/box-plot-chart.json (`files[0].content`).

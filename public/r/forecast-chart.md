# Forecast chart (`forecast-chart`)

> Solid line for what happened, dashed line inside a shaded band for what is expected. The band is the likely range.

Group: Charts. See it work: https://befui.vercel.app/#/components/forecast-chart

## When to use it

- Shows: What happened so far, plus what we expect next with a range around it.
- Read it: The solid line is real data. After the vertical divider the dashed line is the prediction and the shaded band is the likely range. A wider band means less certainty.
- Use it for: Revenue, demand or headcount projections where you want to show uncertainty honestly.
- Skip it when: Predictions with no real uncertainty estimate: a band you made up is worse than a plain dashed line.

## Add it

```bash
npx github:RandomKid24/befui add forecast-chart
```

```tsx
import { ForecastChart } from '@/components/ui/forecast-chart';
```

The file lands in `src/components/ui/forecast-chart.tsx`. It comes with: [area-chart](https://befui.vercel.app/r/area-chart.md), [charts](https://befui.vercel.app/r/charts.md).

## Props

### ForecastChart
Forecast chart: what happened (solid line) and what we expect next (dashed line inside a shaded band). The band is the likely range, wider means less certain. `actual` covers the first labels; `forecast`, `low` and `high` cover the labels after them. The solid line draws first, then the dashed line and band fade in; hover for a readout.

- `labels` (required): `string[]`
- `actual` (required): `number[]`
- `forecast` (required): `number[]`
- `low` (required): `number[]`
- `high` (required): `number[]`
- `format`: `(n: number) => string`, default `(n) => String(n)`
- `className`: `string`

## Example

```tsx
import { ForecastChart } from '@/components/ui/forecast-chart';

export default function ForecastChartDemo() {
  return (
    <ForecastChart
      className="w-[36rem] max-w-full"
      format={(n) => `₹${n}L`}
      labels={['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb']}
      actual={[42, 48, 45, 58, 63, 61, 72]}
      forecast={[76, 81, 84, 90]}
      low={[72, 74, 74, 77]}
      high={[80, 88, 94, 103]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-forecast-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/forecast-chart.json

Source: https://befui.vercel.app/r/forecast-chart.json (`files[0].content`).

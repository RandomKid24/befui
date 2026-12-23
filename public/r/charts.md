# Charts (`charts`)

> Sparkline, bar chart and donut in plain SVG. No chart library.

Group: Charts. See it work: https://befui.vercel.app/#/components/charts

## When to use it

- Shows: Three small charts: a sparkline (a tiny trend line), a bar chart, and a donut (share of a whole).
- Read it: Sparkline: only the shape matters, left is older, right is newer. Bars: taller means more. Donut: a bigger slice means a bigger share, and the slices add up to 100%.
- Use it for: Sparkline inside a stat card, bars to compare a few categories, donut for a split like plan mix.
- Skip it when: Donut with more than five or six slices, or when you need exact numbers: use a table or bar list instead.

## Add it

```bash
npx github:RandomKid24/befui add charts
```

```tsx
import { Sparkline, BarChart, DonutChart, useChartIn } from '@/components/ui/charts';
```

The file lands in `src/components/ui/charts.tsx`.

## Props

### Sparkline

- `data` (required): `number[]`
- `className`: `string`
- `fill`: `boolean`, default `true`

### BarChart

- `data` (required): `{ label: string; value: number }[]`
- `height`: `number`, default `160`
- `className`: `string`

### DonutChart

- `data` (required): `{ label: string; value: number; color?: string }[]`
- `size`: `number`, default `140`
- `thickness`: `number`, default `14`
- `centerLabel`: `React.ReactNode`
- `className`: `string`

## Functions

- `useChartIn()`: True once the element has scrolled into view (immediately for reduced motion). Charts use it to play their entrance.

## Example

```tsx
import { BarChart, DonutChart, Sparkline } from '@/components/ui/charts';
import { Card } from '@/components/ui/card';

export default function ChartsDemo() {
  return (
    <div className="grid w-full gap-4 lg:grid-cols-2">
      <Card className="p-5">
        <p className="mb-4 text-sm font-semibold">Leads per month</p>
        <BarChart data={[{ label: 'May', value: 38 }, { label: 'Jun', value: 52 }, { label: 'Jul', value: 47 }, { label: 'Aug', value: 66 }, { label: 'Sep', value: 59 }, { label: 'Oct', value: 81 }]} />
      </Card>
      <Card className="grid gap-5 p-5">
        <p className="text-sm font-semibold">Lead source</p>
        <DonutChart
          centerLabel={<div><p className="text-xl font-semibold leading-none">342</p><p className="text-[11px] text-muted-foreground">leads</p></div>}
          data={[{ label: 'Website', value: 140 }, { label: 'Referral', value: 90 }, { label: 'Events', value: 70 }, { label: 'Cold outreach', value: 42 }]}
        />
        <div className="h-10 w-40"><Sparkline data={[4, 6, 5, 8, 7, 10, 9, 13]} /></div>
      </Card>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-sparkline>`, `<bef-bar-chart>`, `<bef-donut-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/charts.json
- Flutter: `BefSparkline`, `BefChartPoint`, `BefBarChart`, `BefDonutChart`, added with `npx github:RandomKid24/befui add charts --flutter`

Source: https://befui.vercel.app/r/charts.json (`files[0].content`).

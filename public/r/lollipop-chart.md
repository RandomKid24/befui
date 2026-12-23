# Lollipop chart (`lollipop-chart`)

> A bar chart as a thin stick with a dot on the end, sorted largest first. Lighter than bars when there are many items.

Group: Charts. See it work: https://befui.vercel.app/#/components/lollipop-chart

## When to use it

- Shows: A bar chart drawn with a thin stick and a dot. Same message, less ink.
- Read it: The further the dot from the left, the bigger the value. Sorted biggest first so the ranking reads from the top.
- Use it for: Many items to rank: tickets per customer, bugs per module.
- Skip it when: Only two or three items: a plain bar is fine.

## Add it

```bash
npx github:RandomKid24/befui add lollipop-chart
```

```tsx
import { LollipopChart } from '@/components/ui/lollipop-chart';
```

The file lands in `src/components/ui/lollipop-chart.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### LollipopChart
Lollipop chart: a bar chart drawn as a thin stick with a dot on the end. Same job as bars but lighter, so it reads better with many items (tickets per customer, bugs per module). Sorted largest first unless you pass `sort={false}`. Sticks grow, then the dots land; hover a row for its value.

- `items` (required): `{ label: string; value: number }[]`
- `sort`: `boolean`, default `true`
- `format`: `(n: number) => string`, default `(n) => n.toLocaleString('en-IN')`
- `className`: `string`

## Example

```tsx
import { LollipopChart } from '@/components/ui/lollipop-chart';

export default function LollipopChartDemo() {
  return (
    <LollipopChart
      className="w-[32rem] max-w-full"
      items={[
        { label: 'Checkout', value: 38 }, { label: 'Search', value: 24 }, { label: 'Profile', value: 17 }, { label: 'Notifications', value: 29 },
        { label: 'Billing', value: 12 }, { label: 'Onboarding', value: 8 }, { label: 'Reports', value: 21 },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-lollipop-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/lollipop-chart.json

Source: https://befui.vercel.app/r/lollipop-chart.json (`files[0].content`).

# Pace chart (`pace-chart`)

> Burn-up for a monthly target: running total, the straight line you should be on, a dashed projection to month end, the target line and an ahead or behind pace chip.

Group: Charts. See it work: https://befui.vercel.app/#/components/pace-chart

## When to use it

- Shows: A running total against a target for the month, with where you should be and where you are heading.
- Read it: The solid line is the total so far. The faint straight line is the pace needed to hit the target by month end. The dashed line carries today's daily rate to month end; if it ends below the target line you are behind. The chip says by how much.
- Use it for: Monthly sales or revenue target, a budget burning down, any goal with a deadline.
- Skip it when: Data that is not cumulative, or targets with no end date.

## Add it

```bash
npx github:RandomKid24/befui add pace-chart
```

```tsx
import { PaceChart } from '@/components/ui/pace-chart';
```

The file lands in `src/components/ui/pace-chart.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### PaceChart
Burn-up chart for a monthly target: the running total so far, a faint straight line for where you should be, a dashed projection to month end at the current daily rate, and the target line. A chip says whether you are ahead of or behind pace. Pass cumulative `points`, not daily amounts.

- `points` (required): `PacePoint[]`
- `target` (required): `number`
- `daysInMonth` (required): `number`
- `format`: `(n: number) => string`, default `(n) => String(n)`
- `className`: `string`

## Types

```ts
interface PacePoint {
  /** Day of the month, 1 to `daysInMonth`. */
  day: number;
  /** Total so far on that day (cumulative, never the amount for that day). */
  value: number;
}
```

## Example

```tsx
import { PaceChart } from '@/components/ui/pace-chart';

/** Cumulative won value to day 17 of a 30 day month, against a target of 42.8 Cr. */
export default function PaceChartDemo() {
  const daily = [0.4, 0.4, 1.1, 0.9, 1.6, 0.8, 2.4, 1.2, 0.7, 0.7, 1.6, 1.0, 1.3, 0.8, 0.5, 0.3, 0.2];
  let total = 0;
  const points = daily.map((v, i) => ({ day: i + 1, value: +(total += v).toFixed(2) }));
  return <PaceChart className="w-[34rem] max-w-full" points={points} target={42.8} daysInMonth={30} format={(n) => `₹${n.toFixed(2)} Cr`} />;
}
```

## Without React

- HTML and htmx: `<bef-pace-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/pace-chart.json

Source: https://befui.vercel.app/r/pace-chart.json (`files[0].content`).

# Budget bars (`budget-bars`)

> Spent against budget, one animated bar per line: blue while fine, amber when close, full red once over. A pill says it in words, the spent amount counts up, and what is left or over sits under the bar.

Group: Charts. See it work: https://befui.vercel.app/#/components/budget-bars

## When to use it

- Chart that compares (spent against budget). Others for this job: `bullet-chart` (value against target), `dumbbell-chart` (change per item), `lollipop-chart`, `butterfly-chart` (two sets back to back), `radar-chart` (scores on axes).

## Add it

```bash
npx github:RandomKid24/befui add budget-bars
```

```tsx
import { BudgetBars } from '@/components/ui/budget-bars';
```

The file lands in `src/components/ui/budget-bars.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md), [number-ticker](https://befui.vercel.app/r/number-ticker.md).

## Props

### BudgetBars
Spent against budget, one bar per line. The end of the track is the budget: the bar is blue while you are under, amber from `warnAt` (80%) of the budget, and full red once you are over. A pill on the right says it in words (2% used, Close, 53% over), and under the bar the spent amount counts up beside what is left or how much went over. Rows arrive one after another and each bar grows when it scrolls into view.

- `items` (required): `BudgetItem[]`
- `format`: `(n: number) => string`, default `rupees`
- `warnAt`: `number`, default `0.8`
- `className`: `string`

## Types

```ts
interface BudgetItem {
  label: string;
  spent: number;
  budget: number;
}
```

## Example

```tsx
import { BudgetBars } from '@/components/ui/budget-bars';

/** Blue is under budget, amber is close, red is over. The end of the track is the budget. */
export default function BudgetBarsDemo() {
  return (
    <BudgetBars
      className="w-[36rem] max-w-full"
      items={[
        { label: 'Space booking', spent: 70000, budget: 3650000 },
        { label: 'Stall design', spent: 10000, budget: 111000 },
        { label: 'Local travel', spent: 100000, budget: 111000 },
        { label: 'Banner design', spent: 112000, budget: 111000 },
        { label: 'Gifting', spent: 170000, budget: 111000 },
        { label: 'Machine transportation', spent: 111111, budget: 10000 },
        { label: 'Travel', spent: 10000000, budget: 111000 },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-budget-bars>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/budget-bars.json

Source: https://befui.vercel.app/r/budget-bars.json (`files[0].content`).

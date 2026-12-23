# Token usage chart (`token-usage-chart`)

> AI spend at a glance: tokens per day split into input, output and cached, with totals and an estimated cost from your prices.

Group: Charts. See it work: https://befui.vercel.app/#/components/token-usage-chart

## When to use it

- Shows: Bars of AI tokens per day, split into input, output and cached, with the total and an estimated cost above.
- Read it: Taller bars are heavier days. Output tokens cost more than input, and cached tokens cost least, so a day with many cached tokens is cheaper than its height suggests. Hover a bar for the split.
- Use it for: Watching LLM spend, finding expensive days, showing customers their usage.
- Skip it when: Billing-exact numbers: the cost is an estimate from the prices you pass in.

## Add it

```bash
npx github:RandomKid24/befui add token-usage-chart
```

```tsx
import { TokenUsageChart } from '@/components/ui/token-usage-chart';
```

The file lands in `src/components/ui/token-usage-chart.tsx`. It comes with: [stacked-bar-chart](https://befui.vercel.app/r/stacked-bar-chart.md).

## Props

### TokenUsageChart
AI spend at a glance: tokens per day split into input, output and cached, with totals and an estimated cost on top. Give the price per million tokens for each kind (`price`) and the cost is worked out for you; hover a bar for that day.

- `days` (required): `TokenDay[]`
- `price`: `{ input: number; output: number; cached?: number }`, default `{ input: 3, output: 15, cached: 0.3 }`. Price per million tokens
- `currency`: `string`, default `'$'`
- `className`: `string`

## Types

```ts
interface TokenDay {
  label: string;
  input: number;
  output: number;
  /** Tokens served from the prompt cache. */
  cached?: number;
}
```

## Example

```tsx
import { TokenUsageChart } from '@/components/ui/token-usage-chart';

export default function TokenUsageChartDemo() {
  return (
    <TokenUsageChart
      className="w-[36rem] max-w-full"
      days={[
        { label: 'Mon', input: 820000, output: 210000, cached: 400000 },
        { label: 'Tue', input: 940000, output: 260000, cached: 520000 },
        { label: 'Wed', input: 760000, output: 190000, cached: 610000 },
        { label: 'Thu', input: 1210000, output: 340000, cached: 480000 },
        { label: 'Fri', input: 1100000, output: 300000, cached: 700000 },
        { label: 'Sat', input: 380000, output: 90000, cached: 150000 },
        { label: 'Sun', input: 290000, output: 70000, cached: 120000 },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-token-usage-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/token-usage-chart.json

Source: https://befui.vercel.app/r/token-usage-chart.json (`files[0].content`).

# Candlestick chart (`candlestick-chart`)

> Open, high, low and close per period. Green closed up, red closed down. Candles grow from their midpoint in sequence; hover for the four numbers.

Group: Charts. See it work: https://befui.vercel.app/#/components/candlestick-chart

## When to use it

- Shows: Open, high, low and close for each period, used for prices.
- Read it: The thick body runs from the open to the close. Green means the close was higher than the open, red means lower. The thin line (the wick) reaches the highest and lowest value in the period.
- Use it for: Share prices, currency rates, any value with a daily range.
- Skip it when: Data with only one value per period: use a line chart.

## Add it

```bash
npx github:RandomKid24/befui add candlestick-chart
```

```tsx
import { CandlestickChart } from '@/components/ui/candlestick-chart';
```

The file lands in `src/components/ui/candlestick-chart.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### CandlestickChart
Candlestick chart: open, high, low and close per period (share price, exchange rate, any value with a daily range). Green candles closed higher than they opened, red lower. Candles grow out of their midpoint one after another; hover a candle for its four numbers.

- `data` (required): `Candle[]`
- `format`: `(n: number) => string`, default `(n) => n.toFixed(2)`
- `className`: `string`

## Types

```ts
interface Candle {
  label: string;
  open: number;
  high: number;
  low: number;
  close: number;
}
```

## Example

```tsx
import { CandlestickChart, type Candle } from '@/components/ui/candlestick-chart';

// Deterministic walk so the demo looks the same every time.
const rnd = (i: number) => { const x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x); };
const data: Candle[] = (() => {
  let price = 100;
  return Array.from({ length: 24 }, (_, i) => {
    const open = price;
    const close = open + (rnd(i) - 0.45) * 8;
    price = close;
    return { label: `D${i + 1}`, open, close, high: Math.max(open, close) + rnd(i + 50) * 3, low: Math.min(open, close) - rnd(i + 90) * 3 };
  });
})();

export default function CandlestickChartDemo() {
  return <CandlestickChart className="w-full max-w-xl" data={data} />;
}
```

## Without React

- HTML and htmx: `<bef-candlestick-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/candlestick-chart.json

Source: https://befui.vercel.app/r/candlestick-chart.json (`files[0].content`).

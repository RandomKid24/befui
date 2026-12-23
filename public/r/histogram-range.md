# Histogram range (`histogram-range`)

> A range filter that shows what it will hide: bars of how many items sit at each value, a two-handle slider under them, exact number boxes and a live count.

Group: Inputs. See it work: https://befui.vercel.app/#/components/histogram-range

## When to use it

- Search, filter, keep a view (a range filter that shows what it hides). Others for this job: `search-bar` (live results and recent searches), `search-input`, `saved-views`, `date-preset-select` (Last 7 days), `command` (the Ctrl K palette).

## Add it

```bash
npx github:RandomKid24/befui add histogram-range
```

```tsx
import { HistogramRange } from '@/components/ui/histogram-range';
```

The file lands in `src/components/ui/histogram-range.tsx`. It comes with: [input](https://befui.vercel.app/r/input.md), [range-slider](https://befui.vercel.app/r/range-slider.md).

## Props

### HistogramRange
A range filter that shows what it will hide: bars of how many items sit at each value, a two-handle slider under them and two boxes for exact numbers. Pass the raw numbers in `data`; the bars and the live count are worked out from them.

- `data` (required): `number[]`. One number per item, such as the price of every result
- `value` (required): `[number, number]`
- `onValueChange` (required): `(v: [number, number]) => void`
- `min`: `number`. Ends of the scale. Default to the smallest and largest number in `data`
- `max`: `number`
- `step`: `number`, default `1`
- `bins`: `number`, default `28`
- `label` (required): `string`. What is being filtered, such as "Price per night"
- `noun`: `string`, default `'items'`. What is being counted, such as "stays"
- `format`: `(v: number) => string`, default `String`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { HistogramRange } from '@/components/ui/histogram-range';

// 240 nightly prices, most of them around 3,500 with a long tail
const PRICES = Array.from({ length: 240 }, (_, i) => {
  const wave = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
  return Math.round((900 + wave ** 2.2 * 11000 + ((i * 37) % 23) * 60) / 50) * 50;
});

export default function HistogramRangeDemo() {
  const [price, setPrice] = React.useState<[number, number]>([2000, 6500]);
  return (
    <div className="w-full max-w-sm">
      <HistogramRange label="Price per night" noun="stays" data={PRICES} min={500} max={13000} step={50} value={price} onValueChange={setPrice} format={(v) => `₹${v.toLocaleString('en-IN')}`} />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-histogram-range>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/histogram-range.json
- Flutter: `BefHistogramRange`, added with `npx github:RandomKid24/befui add histogram-range --flutter`

Source: https://befui.vercel.app/r/histogram-range.json (`files[0].content`).

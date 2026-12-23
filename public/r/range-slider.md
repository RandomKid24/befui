# Range slider (`range-slider`)

> Slider with two handles for a range such as a price from 20 to 80. Drag or use the arrow keys; handles never cross.

Group: Inputs. See it work: https://befui.vercel.app/#/components/range-slider

## When to use it

- Pick a value. Others for this job: `transfer-list` (two lists), `color-picker`, `gradient-picker`, `rating`, `model-picker`.

## Add it

```bash
npx github:RandomKid24/befui add range-slider
```

```tsx
import { RangeSlider } from '@/components/ui/range-slider';
```

The file lands in `src/components/ui/range-slider.tsx`.

## Props

### RangeSlider
Slider with two handles for a range, such as a price from 20 to 80. Drag either handle, or focus one and use the arrow keys, Home and End. The handles cannot cross. `value` is `[low, high]`.

- `value` (required): `[number, number]`
- `onValueChange` (required): `(v: [number, number]) => void`
- `min`: `number`, default `0`
- `max`: `number`, default `100`
- `step`: `number`, default `1`
- `format`: `(v: number) => string`, default `String`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { RangeSlider } from '@/components/ui/range-slider';

export default function RangeSliderDemo() {
  const [v, setV] = React.useState<[number, number]>([20, 70]);
  return <RangeSlider className="w-80" value={v} onValueChange={setV} format={(n) => `₹${n}k`} />;
}
```

## Without React

- HTML and htmx: `<bef-range-slider>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/range-slider.json

Source: https://befui.vercel.app/r/range-slider.json (`files[0].content`).

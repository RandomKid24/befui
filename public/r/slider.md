# Slider (`slider`)

> Native range input with a filled track and floating value bubble.

Group: Inputs. See it work: https://befui.vercel.app/#/components/slider

## When to use it

- Pick a value. Others for this job: `range-slider`, `transfer-list` (two lists), `color-picker`, `gradient-picker`, `rating`.

## Add it

```bash
npx github:RandomKid24/befui add slider
```

```tsx
import { Slider } from '@/components/ui/slider';
```

The file lands in `src/components/ui/slider.tsx`.

## Props

### Slider
Native range input with a filled track and a floating value bubble. Keyboard and touch work for free.

- `value` (required): `number`
- `onValueChange` (required): `(v: number) => void`
- `min`: `number`, default `0`
- `max`: `number`, default `100`
- `step`: `number`, default `1`
- `showValue`: `boolean`, default `true`. Show the current value in a bubble above the thumb
- `format`: `(v: number) => string`, default `String`

Also takes <input> attributes without type, value, onChange.

## Example

```tsx
import * as React from 'react';
import { Slider } from '@/components/ui/slider';

export default function SliderDemo() {
  const [v, setV] = React.useState(40);
  return (
    <div className="w-72">
      <div className="mb-1 flex justify-between text-sm"><span className="font-medium">Monthly budget</span><span className="tabular-nums text-muted-foreground">₹{v}k</span></div>
      <Slider aria-label="Budget" value={v} onValueChange={setV} min={10} max={100} step={5} format={(n) => `₹${n}k`} />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-slider>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/slider.json
- Flutter: `BefSlider`, added with `npx github:RandomKid24/befui add slider --flutter`

Source: https://befui.vercel.app/r/slider.json (`files[0].content`).

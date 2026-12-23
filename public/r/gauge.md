# Gauge (`gauge`)

> Half-circle meter with a needle that swings to the value.

Group: Charts. See it work: https://befui.vercel.app/#/components/gauge

## When to use it

- Shows: One number against a range, like a car speedometer.
- Read it: The needle and filled arc show where the value sits between the minimum and maximum. Colored zones tell you if that is good, so a needle in green is fine.
- Use it for: A single health score, CPU load, quota used.
- Skip it when: More than one measure, or precise values. Pair with the number printed in the middle.

## Add it

```bash
npx github:RandomKid24/befui add gauge
```

```tsx
import { Gauge } from '@/components/ui/gauge';
```

The file lands in `src/components/ui/gauge.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### Gauge
Half-circle meter with a needle that swings to the value. Tone follows the value unless you pass one.

- `value` (required): `number`
- `max`: `number`, default `100`
- `label`: `string`
- `size`: `number`, default `200`
- `tone`: `'primary' | 'success' | 'warning' | 'danger'`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { Gauge } from '@/components/ui/gauge';
import { Slider } from '@/components/ui/slider';

export default function GaugeDemo() {
  const [v, setV] = React.useState(72);
  return (
    <div className="grid justify-items-center gap-4">
      <Gauge value={v} label="Team engagement" />
      <Slider aria-label="Gauge value" className="w-56" value={v} onValueChange={setV} showValue={false} />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-gauge>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/gauge.json
- Flutter: `BefGauge`, added with `npx github:RandomKid24/befui add gauge --flutter`

Source: https://befui.vercel.app/r/gauge.json (`files[0].content`).

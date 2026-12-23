# Range gauge (`range-gauge`)

> Speedometer in coloured bands (poor, fair, good) with a needle that swings to the value and a big number.

Group: Charts. See it work: https://befui.vercel.app/#/components/range-gauge

## When to use it

- Shows: A speedometer split into coloured bands with a needle on the current value.
- Read it: The needle points at the value on the scale. The band it sits in (and the word under the number) tells you if that is poor, fair, good or excellent.
- Use it for: Scores with known zones: credit score, health score, NPS, uptime.
- Skip it when: Values with no meaningful zones. Use the plain gauge or a progress ring.

## Add it

```bash
npx github:RandomKid24/befui add range-gauge
```

```tsx
import { RangeGauge } from '@/components/ui/range-gauge';
```

The file lands in `src/components/ui/range-gauge.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### RangeGauge
Speedometer: a half circle in coloured bands (good, fair, poor) with a needle that swings to the value and a big number under it. Unlike the plain gauge, the bands show where the value sits on the scale, so you can see how close it is to the next zone.

- `value` (required): `number`
- `bands` (required): `GaugeBand[]`
- `min`: `number`, default `0`
- `label`: `string`
- `format`: `(n: number) => string`, default `(n) => String(n)`
- `size`: `number`, default `240`
- `className`: `string`

## Types

```ts
interface GaugeBand {
  /** Where this band ends on the scale; bands run in order from `min`. */
  to: number;
  /** Any text color class. */
  color: string;
  label?: string;
}
```

## Example

```tsx
import { RangeGauge } from '@/components/ui/range-gauge';

/** Credit score: poor up to 580, fair to 670, good to 740, excellent to 850. */
export default function RangeGaugeDemo() {
  return (
    <RangeGauge
      min={300}
      value={712}
      label="Credit score"
      bands={[
        { to: 580, color: 'text-destructive', label: 'Poor' },
        { to: 670, color: 'text-warning', label: 'Fair' },
        { to: 740, color: 'text-info', label: 'Good' },
        { to: 850, color: 'text-success', label: 'Excellent' },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-range-gauge>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/range-gauge.json

Source: https://befui.vercel.app/r/range-gauge.json (`files[0].content`).

# Countdown (`countdown`)

> Live countdown with flipping digits.

Group: Motion. See it work: https://befui.vercel.app/#/components/countdown

## When to use it

- Dates and time. Others for this job: `timer`, `stopwatch`, `world-clock`, `analog-clock`, `date-picker`.

## Add it

```bash
npx github:RandomKid24/befui add countdown
```

```tsx
import { Countdown } from '@/components/ui/countdown';
```

The file lands in `src/components/ui/countdown.tsx`.

## Props

### Countdown
Live countdown to a date. Each digit group flips up when it changes.

- `to` (required): `Date | number`
- `onDone`: `() => void`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { Countdown } from '@/components/ui/countdown';

export default function CountdownDemo() {
  const to = React.useMemo(() => Date.now() + 3 * 86400000 + 4 * 3600000, []);
  return <Countdown to={to} />;
}
```

## Without React

- HTML and htmx: `<bef-countdown>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/countdown.json
- Flutter: `BefCountdown`, added with `npx github:RandomKid24/befui add countdown --flutter`

Source: https://befui.vercel.app/r/countdown.json (`files[0].content`).

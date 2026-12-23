# World clock (`world-clock`)

> Cities with live local time, a day or night icon and the hour difference from you.

Group: Time. See it work: https://befui.vercel.app/#/components/world-clock

## When to use it

- Dates and time. Others for this job: `analog-clock`, `date-picker`, `datetime-picker`, `time-picker`, `calendar`.

## Add it

```bash
npx github:RandomKid24/befui add world-clock
```

```tsx
import { WorldClock } from '@/components/ui/world-clock';
```

The file lands in `src/components/ui/world-clock.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### WorldClock
List of cities with live local time, day or night icon and the hour difference from you.

- `zones` (required): `Zone[]`
- `className`: `string`

## Types

```ts
interface Zone { city: string; timeZone: string }
```

## Example

```tsx
import { WorldClock } from '@/components/ui/world-clock';

export default function WorldClockDemo() {
  return (
    <WorldClock
      className="w-80"
      zones={[
        { city: 'Mumbai', timeZone: 'Asia/Kolkata' },
        { city: 'London', timeZone: 'Europe/London' },
        { city: 'San Francisco', timeZone: 'America/Los_Angeles' },
        { city: 'Singapore', timeZone: 'Asia/Singapore' },
        { city: 'Sydney', timeZone: 'Australia/Sydney' },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-world-clock>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/world-clock.json

Source: https://befui.vercel.app/r/world-clock.json (`files[0].content`).

# Analog clock (`analog-clock`)

> SVG clock for any time zone, with a second hand that ticks with a small bounce.

Group: Time. See it work: https://befui.vercel.app/#/components/analog-clock

## When to use it

- Dates and time. Others for this job: `date-picker`, `datetime-picker`, `time-picker`, `calendar`, `event-calendar` (month and week).

## Add it

```bash
npx github:RandomKid24/befui add analog-clock
```

```tsx
import { AnalogClock } from '@/components/ui/analog-clock';
```

The file lands in `src/components/ui/analog-clock.tsx`.

## Props

### AnalogClock
SVG clock that shows the real time in any IANA time zone. The second hand ticks with a little bounce.

- `timeZone`: `string`
- `size`: `number`, default `160`
- `className`: `string`

## Example

```tsx
import { AnalogClock } from '@/components/ui/analog-clock';

const zones = [['Mumbai', 'Asia/Kolkata'], ['London', 'Europe/London'], ['New York', 'America/New_York']] as const;

export default function AnalogClockDemo() {
  return (
    <div className="flex flex-wrap justify-center gap-8">
      {zones.map(([city, tz]) => (
        <div key={tz} className="grid justify-items-center gap-2">
          <AnalogClock timeZone={tz} size={128} />
          <span className="text-sm font-medium">{city}</span>
        </div>
      ))}
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-analog-clock>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/analog-clock.json

Source: https://befui.vercel.app/r/analog-clock.json (`files[0].content`).

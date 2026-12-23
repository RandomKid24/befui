# Day agenda (`day-agenda`)

> One day as a time grid: events sit at their time, overlapping ones share the width, a red now-line marks the time.

Group: Time. See it work: https://befui.vercel.app/#/components/day-agenda

## When to use it

- Dates and time (one day as a time grid). Others for this job: `week-strip` (pick a day), `timezone-picker`, `cron-builder` (a schedule in words), `duration-input` (1h 30m), `relative-time`.

## Add it

```bash
npx github:RandomKid24/befui add day-agenda
```

```tsx
import { DayAgenda } from '@/components/ui/day-agenda';
```

The file lands in `src/components/ui/day-agenda.tsx`.

## Props

### DayAgenda
One day as a time grid: events sit at their start time with height for their length, and overlapping events share the width side by side (a calendar day view, a doctor's or room schedule). Pass `now` ("HH:MM") for a red now-line. Events slide in on first render; `onSelect` makes them clickable. Scroll the frame by giving it a `height`.

- `events` (required): `AgendaEvent[]`
- `startHour`: `number`, default `8`
- `endHour`: `number`, default `19`
- `hourHeight`: `number`, default `56`
- `now`: `string`
- `onSelect`: `(e: AgendaEvent) => void`
- `height`: `number | string`
- `className`: `string`

## Types

```ts
interface AgendaEvent {
  id: string;
  title: string;
  /** 24-hour "HH:MM". */
  start: string;
  end: string;
  location?: string;
  /** Any text color class for the accent bar. Defaults to primary. */
  color?: string;
}
```

## Example

```tsx
import { DayAgenda } from '@/components/ui/day-agenda';

export default function DayAgendaDemo() {
  return (
    <DayAgenda
      className="w-[30rem] max-w-full"
      height={420}
      now="11:20"
      onSelect={() => {}}
      events={[
        { id: '1', title: 'Stand-up', start: '09:00', end: '09:30', location: 'Room 2' },
        { id: '2', title: 'Design review', start: '10:00', end: '11:30', location: 'Zoom', color: 'text-success' },
        { id: '3', title: '1:1 with Isha', start: '10:30', end: '11:00', color: 'text-warning' },
        { id: '4', title: 'Lunch', start: '13:00', end: '14:00', color: 'text-info' },
        { id: '5', title: 'Sprint planning', start: '15:00', end: '17:00', location: 'Main hall' },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-day-agenda>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/day-agenda.json
- Flutter: `BefAgendaEvent`, `BefDayAgenda`, added with `npx github:RandomKid24/befui add day-agenda --flutter`

Source: https://befui.vercel.app/r/day-agenda.json (`files[0].content`).

# Event calendar (`event-calendar`)

> Month view with events on their days, multi-day spans, +n more overflow, locale-aware names and RTL arrows.

Group: Time. See it work: https://befui.vercel.app/#/components/event-calendar

## When to use it

- Dates and time (month and week). Others for this job: `day-agenda` (one day as a time grid), `week-strip` (pick a day), `timezone-picker`, `cron-builder` (a schedule in words), `duration-input` (1h 30m).
- Bookings and seats. Others for this job: `block:box-office`, `seat-map`.

## Add it

```bash
npx github:RandomKid24/befui add event-calendar
```

```tsx
import { EventCalendar } from '@/components/ui/event-calendar';
```

The file lands in `src/components/ui/event-calendar.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [calendar](https://befui.vercel.app/r/calendar.md), [icons](https://befui.vercel.app/r/icons.md).

## Props

### EventCalendar
Full month view with events on their days, "+n more" overflow, and month navigation. Month names and weekdays follow `locale`, and arrow icons flip in right-to-left pages.

- `events` (required): `CalendarEvent[]`
- `onEventClick`: `(e: CalendarEvent) => void`
- `onDayClick`: `(d: Date) => void`
- `month`: `Date`. Controlled month. Leave out to let the calendar manage it
- `onMonthChange`: `(m: Date) => void`
- `weekStartsOn`: `0 | 1`, default `0`
- `locale`: `string`, default `'en-US'`
- `maxPerDay`: `number`, default `3`
- `defaultView`: `'month' | 'week'`, default `'month'`. Month grid or a week with every event listed. People can switch with the toggle
- `className`: `string`

## Types

```ts
interface CalendarEvent {
  id: string;
  title: string;
  /** First day. Multi-day events show on every day up to `end`. */
  start: Date;
  end?: Date;
  tone?: EventTone;
}

type EventTone = 'primary' | 'success' | 'warning' | 'destructive' | 'muted';
```

## Example

```tsx
import * as React from 'react';
import { EventCalendar, type CalendarEvent } from '@/components/ui/event-calendar';
import { toast } from '@/components/ui/toast';

const d = (day: number) => { const t = new Date(); return new Date(t.getFullYear(), t.getMonth(), day); };
const events: CalendarEvent[] = [
  { id: '1', title: 'Sprint planning', start: d(3), tone: 'primary' },
  { id: '2', title: 'Diwali break', start: d(9), end: d(12), tone: 'warning' },
  { id: '3', title: 'Payroll run', start: d(15), tone: 'success' },
  { id: '4', title: 'Design review', start: d(15), tone: 'primary' },
  { id: '5', title: 'Offsite', start: d(15), end: d(16), tone: 'muted' },
  { id: '6', title: '1:1 with Meera', start: d(15), tone: 'primary' },
  { id: '7', title: 'Audit deadline', start: d(24), tone: 'destructive' },
];

export default function EventCalendarDemo() {
  return <EventCalendar className="w-full" events={events} weekStartsOn={1} onEventClick={(e) => toast.info(e.title)} />;
}
```

## Without React

- HTML and htmx: `<bef-event-calendar>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/event-calendar.json

Source: https://befui.vercel.app/r/event-calendar.json (`files[0].content`).

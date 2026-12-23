# Calendar (`calendar`)

> Month grid for one day or a range. Arrow keys, Page Up/Down, Home and End work.

Group: Inputs. See it work: https://befui.vercel.app/#/components/calendar

## When to use it

- Dates and time. Others for this job: `event-calendar` (month and week), `day-agenda` (one day as a time grid), `week-strip` (pick a day), `timezone-picker`, `cron-builder` (a schedule in words).

## Add it

```bash
npx github:RandomKid24/befui add calendar
```

```tsx
import { Calendar, startOfDay, addDays, addMonths, isSameDay } from '@/components/ui/calendar';
```

The file lands in `src/components/ui/calendar.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### Calendar

- `defaultMonth`: `Date`. Month shown first. Defaults to the selected date, or today
- `disabled`: `(date: Date) => boolean`. Return true for days that cannot be picked
- `weekStartsOn`: `0 | 1`, default `0`. 0 is Sunday, 1 is Monday
- `locale`: `string`, default `'en-US'`. BCP 47 tag for month and weekday names, e.g. 'de-DE' or 'ar-EG'. Defaults to 'en-US'
- `className`: `string`
- `mode`: `'single' | 'range'`
- `selected`: `Date | DateRange`
- `onSelect`: `(date: Date | undefined) => void | (range: DateRange) => void`

## Types

```ts
interface DateRange {
  from?: Date;
  to?: Date;
}
```

## Functions

- `startOfDay(d: Date)`
- `addDays(d: Date, n: number)`
- `addMonths(d: Date, n: number)`
- `isSameDay(a?: Date, b?: Date)`

## Example

```tsx
import * as React from 'react';
import { Calendar, type DateRange, addDays, startOfDay } from '@/components/ui/calendar';

export default function CalendarDemo() {
  const [day, setDay] = React.useState<Date | undefined>(new Date());
  const [range, setRange] = React.useState<DateRange>();
  const today = startOfDay(new Date());
  return (
    <div className="flex flex-wrap items-start justify-center gap-6">
      <div className="rounded-xl border bg-card p-3">
        <Calendar selected={day} onSelect={setDay} />
      </div>
      <div className="rounded-xl border bg-card p-3">
        <Calendar mode="range" selected={range} onSelect={setRange} weekStartsOn={1} disabled={(d) => d < addDays(today, -1)} />
      </div>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-calendar>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/calendar.json
- Flutter: `BefDateRange`, `BefCalendar`, added with `npx github:RandomKid24/befui add calendar --flutter`

Source: https://befui.vercel.app/r/calendar.json (`files[0].content`).

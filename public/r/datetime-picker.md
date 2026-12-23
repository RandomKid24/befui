# Date and time picker (`datetime-picker`)

> One field for a day and a time: calendar on top, time picker below.

Group: Inputs. See it work: https://befui.vercel.app/#/components/datetime-picker

## When to use it

- Dates and time. Others for this job: `time-picker`, `calendar`, `event-calendar` (month and week), `day-agenda` (one day as a time grid), `week-strip` (pick a day).

## Add it

```bash
npx github:RandomKid24/befui add datetime-picker
```

```tsx
import { DateTimePicker } from '@/components/ui/datetime-picker';
```

The file lands in `src/components/ui/datetime-picker.tsx`. It comes with: [calendar](https://befui.vercel.app/r/calendar.md), [icons](https://befui.vercel.app/r/icons.md), [popover](https://befui.vercel.app/r/popover.md), [time-picker](https://befui.vercel.app/r/time-picker.md).

## Props

### DateTimePicker
Date and time in one field. Pick the day on the calendar, set the time below it. Value is a Date (local time).

- `value`: `Date`
- `onChange` (required): `(value: Date | undefined) => void`
- `placeholder`: `string`, default `'Pick date and time'`
- `minuteStep`: `number`, default `5`
- `disabledDays`: `(d: Date) => boolean`
- `className`: `string`
- `id`: `string`

## Example

```tsx
import * as React from 'react';
import { DateTimePicker } from '@/components/ui/datetime-picker';
import { Field } from '@/components/ui/label';
import { addDays, startOfDay } from '@/components/ui/calendar';

export default function DateTimePickerDemo() {
  const [at, setAt] = React.useState<Date>();
  const today = startOfDay(new Date());
  return (
    <div className="w-full max-w-xs">
      <Field label="Interview slot" htmlFor="slot" hint={at ? at.toISOString() : 'Pick a day, then set the time.'}>
        <DateTimePicker id="slot" value={at} onChange={setAt} disabledDays={(d) => d < addDays(today, 0)} />
      </Field>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-date-time-picker>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/datetime-picker.json
- Flutter: `BefDateTimePicker`, added with `npx github:RandomKid24/befui add datetime-picker --flutter`

Source: https://befui.vercel.app/r/datetime-picker.json (`files[0].content`).

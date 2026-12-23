# Date picker (`date-picker`)

> Date and date range fields that open a calendar. The range picker has optional quick presets (Last 7 days, This month...) and a day count. Closes on pick.

Group: Inputs. See it work: https://befui.vercel.app/#/components/date-picker

## When to use it

- Dates and time. Others for this job: `datetime-picker`, `time-picker`, `calendar`, `event-calendar` (month and week), `day-agenda` (one day as a time grid).

## Add it

```bash
npx github:RandomKid24/befui add date-picker
```

```tsx
import { DatePicker, DateRangePicker, formatDate, defaultRangePresets } from '@/components/ui/date-picker';
```

The file lands in `src/components/ui/date-picker.tsx`. It comes with: [calendar](https://befui.vercel.app/r/calendar.md), [icons](https://befui.vercel.app/r/icons.md), [popover](https://befui.vercel.app/r/popover.md).

## Props

### DatePicker

- `value`: `V`
- `onChange`: `(value: V | undefined) => void`
- `placeholder`: `string`, default `'Pick a date'`
- `disabled`: `boolean`
- `invalid`: `boolean`. Marks the field invalid (aria-invalid) and draws the error border
- `disabledDays`: `(date: Date) => boolean`. Return true for days that cannot be picked
- `clearable`: `boolean`
- `locale`: `string`. BCP 47 tag for the field text and the calendar, e.g. 'de-DE'. Defaults to 'en-GB'
- `className`: `string`
- `id`: `string`

### DateRangePicker
Pick a start and end date. `presets` adds quick ranges beside the calendar (true for the defaults, or your own list).

- `value`: `V`
- `onChange`: `(value: V | undefined) => void`
- `placeholder`: `string`, default `'Pick a date range'`
- `disabled`: `boolean`
- `invalid`: `boolean`. Marks the field invalid (aria-invalid) and draws the error border
- `disabledDays`: `(date: Date) => boolean`. Return true for days that cannot be picked
- `clearable`: `boolean`
- `locale`: `string`. BCP 47 tag for the field text and the calendar, e.g. 'de-DE'. Defaults to 'en-GB'
- `className`: `string`
- `id`: `string`
- `presets`: `boolean | RangePreset[]`

## Types

```ts
interface RangePreset {
  label: string;
  range: () => DateRange;
}

interface DateRange {
  from?: Date;
  to?: Date;
}
```

## Functions

- `formatDate(d: Date, locale = 'en-GB')`

## Example

```tsx
import * as React from 'react';
import { DatePicker, DateRangePicker } from '@/components/ui/date-picker';
import type { DateRange } from '@/components/ui/calendar';
import { Field } from '@/components/ui/label';
import { addDays, startOfDay } from '@/components/ui/calendar';

export default function DatePickerDemo() {
  const [joined, setJoined] = React.useState<Date>();
  const [leave, setLeave] = React.useState<DateRange>();
  const [period, setPeriod] = React.useState<DateRange>();
  const today = startOfDay(new Date());
  return (
    <div className="grid w-full max-w-sm gap-4">
      <Field label="Joining date" htmlFor="join" hint="Clear it with the x.">
        <DatePicker id="join" value={joined} onChange={setJoined} clearable />
      </Field>
      <Field label="Leave dates" htmlFor="leave" hint="Past dates are disabled.">
        <DateRangePicker id="leave" value={leave} onChange={setLeave} disabledDays={(d) => d < addDays(today, 0)} clearable />
      </Field>
      <Field label="Report period" htmlFor="period" hint="Quick ranges on the left.">
        <DateRangePicker id="period" value={period} onChange={setPeriod} presets clearable />
      </Field>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-date-picker>`, `<bef-date-range-picker>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/date-picker.json
- Flutter: `BefDatePicker`, `BefDateRangePicker`, added with `npx github:RandomKid24/befui add date-picker --flutter`

Source: https://befui.vercel.app/r/date-picker.json (`files[0].content`).

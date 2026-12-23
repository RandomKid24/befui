# Time picker (`time-picker`)

> Hour, minute and AM/PM segments you type into or step with arrow keys. 12 or 24 hour.

Group: Time. See it work: https://befui.vercel.app/#/components/time-picker

## When to use it

- Dates and time. Others for this job: `calendar`, `event-calendar` (month and week), `day-agenda` (one day as a time grid), `week-strip` (pick a day), `timezone-picker`.

## Add it

```bash
npx github:RandomKid24/befui add time-picker
```

```tsx
import { TimePicker } from '@/components/ui/time-picker';
```

The file lands in `src/components/ui/time-picker.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### TimePicker
Value is always 24-hour "HH:MM", whatever the display. Each segment takes arrow keys, typing, and wraps around.

- `value` (required): `string`
- `onValueChange` (required): `(v: string) => void`
- `hour12`: `boolean`, default `true`
- `minuteStep`: `number`, default `1`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { TimePicker } from '@/components/ui/time-picker';

export default function TimePickerDemo() {
  const [a, setA] = React.useState('09:30');
  const [b, setB] = React.useState('17:45');
  return (
    <div className="grid justify-items-start gap-4">
      <div className="grid gap-1.5"><span className="text-xs text-muted-foreground">Shift starts (12-hour)</span><TimePicker value={a} onValueChange={setA} minuteStep={15} /></div>
      <div className="grid gap-1.5"><span className="text-xs text-muted-foreground">Shift ends (24-hour)</span><TimePicker value={b} onValueChange={setB} hour12={false} minuteStep={15} /></div>
      <p className="text-xs text-muted-foreground">Click a part, then use arrow keys or type. Value: {a} to {b}</p>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-time-picker>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/time-picker.json
- Flutter: `BefTimePicker`, added with `npx github:RandomKid24/befui add time-picker --flutter`

Source: https://befui.vercel.app/r/time-picker.json (`files[0].content`).

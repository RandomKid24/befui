# Timezone picker (`timezone-picker`)

> Search every time zone by city or region and see its offset and the time there now. Starts on your own zone.

Group: Time. See it work: https://befui.vercel.app/#/components/timezone-picker

## When to use it

- Dates and time. Others for this job: `cron-builder` (a schedule in words), `duration-input` (1h 30m), `relative-time`, `countdown`, `timer`.

## Add it

```bash
npx github:RandomKid24/befui add timezone-picker
```

```tsx
import { TimezonePicker } from '@/components/ui/timezone-picker';
```

The file lands in `src/components/ui/timezone-picker.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md), [popover](https://befui.vercel.app/r/popover.md).

## Props

### TimezonePicker
Search every time zone by city or region and see its offset and the time there right now. Controlled with `value` (an IANA name such as `Asia/Kolkata`); `onChange` fires on pick. Starts on your own zone when no value is set.

- `value`: `string`
- `onChange`: `(tz: string) => void`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { TimezonePicker } from '@/components/ui/timezone-picker';

export default function TimezonePickerDemo() {
  const [tz, setTz] = React.useState('Asia/Kolkata');
  return <TimezonePicker value={tz} onChange={setTz} />;
}
```

## Without React

- HTML and htmx: `<bef-timezone-picker>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/timezone-picker.json

Source: https://befui.vercel.app/r/timezone-picker.json (`files[0].content`).

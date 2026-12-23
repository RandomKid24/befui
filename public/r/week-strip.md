# Week strip (`week-strip`)

> Seven day pills with previous and next week arrows, a selected day and dots under days that have something. Arrow keys move the day.

Group: Time. See it work: https://befui.vercel.app/#/components/week-strip

## When to use it

- Dates and time (pick a day). Others for this job: `timezone-picker`, `cron-builder` (a schedule in words), `duration-input` (1h 30m), `relative-time`, `countdown`.

## Add it

```bash
npx github:RandomKid24/befui add week-strip
```

```tsx
import { WeekStrip } from '@/components/ui/week-strip';
```

The file lands in `src/components/ui/week-strip.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### WeekStrip
One-week date picker for the top of a schedule, attendance or booking screen: seven day pills, arrows for the previous and next week, a highlighted selected day and a dot under days that have something (`marks`, keyed by YYYY-MM-DD, with an optional count). Arrow keys move the selection. Week starts on `weekStartsOn` (1 = Monday). Names follow `locale`.

- `value` (required): `Date`
- `onChange` (required): `(d: Date) => void`
- `marks`: `Record<string, number | true>`, default `{}`
- `weekStartsOn`: `0 | 1`, default `1`
- `locale`: `string`
- `min`: `Date`
- `max`: `Date`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { WeekStrip } from '@/components/ui/week-strip';

export default function WeekStripDemo() {
  const [day, setDay] = React.useState(() => new Date());
  const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const t = new Date();
  const at = (n: number) => { const d = new Date(t); d.setDate(d.getDate() + n); return iso(d); };
  return (
    <div className="grid w-[26rem] max-w-full gap-3">
      <WeekStrip value={day} onChange={setDay} marks={{ [at(-1)]: 1, [at(0)]: 2, [at(1)]: 3, [at(3)]: true }} />
      <p className="text-center text-xs text-muted-foreground">Selected: {day.toDateString()}</p>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-week-strip>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/week-strip.json
- Flutter: `BefWeekStrip`, added with `npx github:RandomKid24/befui add week-strip --flutter`

Source: https://befui.vercel.app/r/week-strip.json (`files[0].content`).

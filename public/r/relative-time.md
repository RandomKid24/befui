# Relative time (`relative-time`)

> "3 minutes ago", kept live. Hover for the full date. Uses Intl, so it speaks your locale.

Group: Time. See it work: https://befui.vercel.app/#/components/relative-time

## When to use it

- Dates and time. Others for this job: `countdown`, `timer`, `stopwatch`, `world-clock`, `analog-clock`.

## Add it

```bash
npx github:RandomKid24/befui add relative-time
```

```tsx
import { RelativeTime, relative } from '@/components/ui/relative-time';
```

The file lands in `src/components/ui/relative-time.tsx`.

## Props

### RelativeTime
"3 minutes ago", live. Hover for the full date. Refreshes every 10 seconds, or every minute once it is older than an hour.

- `date` (required): `Date | string | number`
- `className`: `string`

## Functions

- `relative(date: Date, now = Date.now(), locale?: string)`

## Example

```tsx
import * as React from 'react';
import { RelativeTime } from '@/components/ui/relative-time';

export default function RelativeTimeDemo() {
  const now = React.useMemo(() => Date.now(), []);
  const items = [
    ['Leave approved', now - 25000],
    ['Payslip generated', now - 14 * 60000],
    ['Review submitted', now - 5 * 3600000],
    ['Joined the team', now - 3 * 86400000],
    ['Offer expires', now + 2 * 86400000],
  ] as const;
  return (
    <ul className="w-72 divide-y rounded-xl border bg-card text-sm">
      {items.map(([t, d]) => (
        <li key={t} className="flex justify-between px-4 py-2.5"><span>{t}</span><RelativeTime date={d} className="text-muted-foreground" /></li>
      ))}
    </ul>
  );
}
```

## Without React

- HTML and htmx: `<bef-relative-time>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/relative-time.json
- Flutter: `BefRelativeTime`, added with `npx github:RandomKid24/befui add relative-time --flutter`

Source: https://befui.vercel.app/r/relative-time.json (`files[0].content`).

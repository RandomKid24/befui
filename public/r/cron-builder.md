# Cron builder (`cron-builder`)

> Pick a schedule in words (every N minutes, daily, weekly, monthly) and get the cron expression, a plain sentence and the next three runs. Custom mode checks your own.

Group: Time. See it work: https://befui.vercel.app/#/components/cron-builder

## When to use it

- Dates and time (a schedule in words). Others for this job: `duration-input` (1h 30m), `relative-time`, `countdown`, `timer`, `stopwatch`.

## Add it

```bash
npx github:RandomKid24/befui add cron-builder
```

```tsx
import { CronBuilder, nextRuns } from '@/components/ui/cron-builder';
```

The file lands in `src/components/ui/cron-builder.tsx`. It comes with: [copy-button](https://befui.vercel.app/r/copy-button.md).

## Props

### CronBuilder
Pick a schedule in words (every N minutes, hourly, daily, weekly, monthly) and get the cron expression, a plain sentence and the next three run times. Choose Custom to type your own five fields; it says if it cannot read them. Controlled with `value`.

- `value`: `string`
- `onChange`: `(cron: string) => void`
- `className`: `string`

## Functions

- `nextRuns(expr: string, count = 3, from = new Date()): Date[] | null`: The next `count` times a 5-field cron expression fires after `from`, or null if the expression is invalid.

## Example

```tsx
import * as React from 'react';
import { CronBuilder } from '@/components/ui/cron-builder';

export default function CronBuilderDemo() {
  const [cron, setCron] = React.useState('0 9 * * 1');
  return <CronBuilder className="w-[34rem] max-w-full" value={cron} onChange={setCron} />;
}
```

## Without React

- HTML and htmx: `<bef-cron-builder>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/cron-builder.json

Source: https://befui.vercel.app/r/cron-builder.json (`files[0].content`).

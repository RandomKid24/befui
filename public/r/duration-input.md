# Duration input (`duration-input`)

> Type lengths of time the way people say them (1h 30m, 90m, 2d) and get seconds back, with min and max messages. Tidies the text on blur.

Group: Inputs. See it work: https://befui.vercel.app/#/components/duration-input

## When to use it

- Dates and time (1h 30m). Others for this job: `relative-time`, `countdown`, `timer`, `stopwatch`, `world-clock`.

## Add it

```bash
npx github:RandomKid24/befui add duration-input
```

```tsx
import { DurationInput, parseDuration, formatDuration } from '@/components/ui/duration-input';
```

The file lands in `src/components/ui/duration-input.tsx`.

## Props

### DurationInput
A text field for lengths of time you can type the way people say them: 1h 30m, 90m, 2d, 45 (minutes). On leaving the field it rewrites what you typed in a tidy form and gives the value in seconds. `min` and `max` (in seconds) are enforced with a message.

- `value`: `number`
- `onChange`: `(seconds: number | undefined) => void`
- `min`: `number`
- `max`: `number`
- `placeholder`: `string`, default `'e.g. 1h 30m'`
- `className`: `string`

## Functions

- `parseDuration(text: string, bare: 's' | 'm' = 'm'): number | null`: "1h 30m", "90m", "1.5h", "2d4h", "45" (minutes) to seconds, or null when it cannot be read.
- `formatDuration(seconds: number): string`: 5400 -> "1h 30m".

## Example

```tsx
import * as React from 'react';
import { DurationInput } from '@/components/ui/duration-input';

export default function DurationInputDemo() {
  const [s, setS] = React.useState<number | undefined>(5400);
  return (
    <div className="grid gap-2">
      <DurationInput value={s} onChange={setS} min={60} max={604800} />
      <p className="text-xs text-muted-foreground">{s === undefined ? 'No duration' : `${s} seconds`}. Try 90m, 2d or 1h30m.</p>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-duration-input>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/duration-input.json

Source: https://befui.vercel.app/r/duration-input.json (`files[0].content`).

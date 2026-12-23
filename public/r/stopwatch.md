# Stopwatch (`stopwatch`)

> Start, pause, lap and reset, down to hundredths of a second.

Group: Time. See it work: https://befui.vercel.app/#/components/stopwatch

## When to use it

- Dates and time. Others for this job: `world-clock`, `analog-clock`, `date-picker`, `datetime-picker`, `time-picker`.

## Add it

```bash
npx github:RandomKid24/befui add stopwatch
```

```tsx
import { Stopwatch } from '@/components/ui/stopwatch';
```

The file lands in `src/components/ui/stopwatch.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md).

## Props

### Stopwatch
Start, pause, lap and reset. Keeps counting from where it paused.

- `className`: `string`

## Example

```tsx
import { Stopwatch } from '@/components/ui/stopwatch';

export default function StopwatchDemo() {
  return <Stopwatch />;
}
```

## Without React

- HTML and htmx: `<bef-stopwatch>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/stopwatch.json
- Flutter: `BefStopwatch`, added with `npx github:RandomKid24/befui add stopwatch --flutter`

Source: https://befui.vercel.app/r/stopwatch.json (`files[0].content`).

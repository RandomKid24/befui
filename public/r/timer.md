# Timer (`timer`)

> Countdown with a ring that drains smoothly, presets and an onDone callback.

Group: Time. See it work: https://befui.vercel.app/#/components/timer

## When to use it

- Dates and time. Others for this job: `stopwatch`, `world-clock`, `analog-clock`, `date-picker`, `datetime-picker`.

## Add it

```bash
npx github:RandomKid24/befui add timer
```

```tsx
import { Timer } from '@/components/ui/timer';
```

The file lands in `src/components/ui/timer.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md).

## Props

### Timer
Countdown with a ring that drains smoothly. Pick a preset, start, pause. Calls onDone at zero.

- `presets`: `number[]`, default `[1, 5, 10, 25]`. Preset lengths in minutes
- `defaultMinutes`: `number`, default `5`
- `onDone`: `() => void`
- `className`: `string`

## Example

```tsx
import { Timer } from '@/components/ui/timer';
import { toast } from '@/components/ui/toast';

export default function TimerDemo() {
  return <Timer onDone={() => toast.success('Time is up')} />;
}
```

## Without React

- HTML and htmx: `<bef-timer>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/timer.json
- Flutter: `BefTimer`, added with `npx github:RandomKid24/befui add timer --flutter`

Source: https://befui.vercel.app/r/timer.json (`files[0].content`).

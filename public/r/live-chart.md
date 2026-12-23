# Live chart (`live-chart`)

> Streaming line chart that slides left as new values arrive. You give it a function for the next value; pause it any time.

Group: Charts. See it work: https://befui.vercel.app/#/components/live-chart

## When to use it

- Shows: A line that keeps moving as fresh numbers arrive, like a heart-rate monitor.
- Read it: The right edge is now; older values slide off to the left. The tag at the top right is the latest value.
- Use it for: Active users right now, requests per second, CPU, queue length.
- Skip it when: Historical analysis. It forgets old points; use a line or area chart for a full history.

## Add it

```bash
npx github:RandomKid24/befui add live-chart
```

```tsx
import { LiveChart } from '@/components/ui/live-chart';
```

The file lands in `src/components/ui/live-chart.tsx`.

## Props

### LiveChart
Streaming line chart that scrolls left as new points arrive: active users, requests per second, CPU. `next(prev)` returns the next value every `intervalMs`. Set `paused` to freeze it. The line slides smoothly between ticks (a plain jump with reduced motion). Colored with a text-* class.

- `next` (required): `(prev: number) => number`
- `points`: `number`, default `40`
- `intervalMs`: `number`, default `1000`
- `height`: `number`, default `120`
- `paused`: `boolean`
- `format`: `(n: number) => string`, default `(n) => String(Math.round(n))`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { Button } from '@/components/ui/button';
import { LiveChart } from '@/components/ui/live-chart';

export default function LiveChartDemo() {
  const [paused, setPaused] = React.useState(false);
  return (
    <div className="grid w-full max-w-lg gap-3">
      <div className="flex items-center justify-between"><span className="text-sm font-medium">Active users</span><Button size="xs" variant="outline" onClick={() => setPaused(!paused)}>{paused ? 'Resume' : 'Pause'}</Button></div>
      <LiveChart paused={paused} next={(p) => Math.max(10, Math.min(95, p + (Math.random() - 0.5) * 14))} />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-live-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/live-chart.json

Source: https://befui.vercel.app/r/live-chart.json (`files[0].content`).

# Heatmap (`heatmap`)

> Contribution-style grid for daily activity. Cells pop in column by column.

Group: Charts. See it work: https://befui.vercel.app/#/components/heatmap

## When to use it

- Shows: Activity per day over many weeks, like the GitHub contribution graph.
- Read it: Each square is a day. Darker means more activity. Each column is a week and each row is a weekday, so streaks look like dark lines.
- Use it for: Check-ins, commits, support tickets per day, habit tracking.
- Skip it when: Short spans of a few days, or when exact counts matter (hover shows them, but a table is clearer).

## Add it

```bash
npx github:RandomKid24/befui add heatmap
```

```tsx
import { Heatmap } from '@/components/ui/heatmap';
```

The file lands in `src/components/ui/heatmap.tsx`.

## Props

### Heatmap
Contribution-style grid. `values` is one number per day, oldest first, ending on `endDate`. Cells pop in column by column.

- `values` (required): `number[]`
- `endDate`: `Date`, default `new Date()`
- `unit`: `string`, default `'contributions'`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { Heatmap } from '@/components/ui/heatmap';

export default function HeatmapDemo() {
  // Deterministic pseudo-random so the demo looks the same every time.
  const values = React.useMemo(() => Array.from({ length: 26 * 7 }, (_, i) => {
    const x = Math.sin(i * 12.9898) * 43758.5453;
    const r = x - Math.floor(x);
    const weekend = i % 7 === 0 || i % 7 === 6;
    return r < (weekend ? 0.6 : 0.2) ? 0 : Math.floor(r * 12);
  }), []);
  return <Heatmap values={values} unit="check-ins" />;
}
```

## Without React

- HTML and htmx: `<bef-heatmap>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/heatmap.json

Source: https://befui.vercel.app/r/heatmap.json (`files[0].content`).

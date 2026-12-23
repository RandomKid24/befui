# Paint grid (`paint-grid`)

> A weekly plan you paint by dragging: opening hours, heating or on-call cover. Pick a level, drag across the cells, or use arrows and Space.

Group: Inputs. See it work: https://befui.vercel.app/#/components/paint-grid

## When to use it

- Plan people and work (a weekly on and off plan). Others for this job: `challenge-tracker` (a day-by-day goal), `shift-roster` (a week of shifts, people by days), `gantt`, `swimlane-timeline` (bookings per person or machine), `roadmap-timeline`.

## Add it

```bash
npx github:RandomKid24/befui add paint-grid
```

```tsx
import { PaintGrid } from '@/components/ui/paint-grid';
```

The file lands in `src/components/ui/paint-grid.tsx`.

## Props

### PaintGrid
A weekly plan you paint: pick a level, then drag across the cells (opening hours, heating, on-call cover). `value[row][col]` is an index into `levels`. With a keyboard, arrows move and Space or Enter paints.

- `rows` (required): `string[]`
- `cols` (required): `string[]`
- `levels` (required): `PaintLevel[]`
- `value` (required): `number[][]`
- `onChange` (required): `(next: number[][]) => void`
- `label` (required): `string`. What is being planned, for screen readers
- `labelEvery`: `number`, default `3`. Show every nth column heading so they do not collide
- `className`: `string`

## Types

```ts
interface PaintLevel {
  label: string;
}
```

## Example

```tsx
import * as React from 'react';
import { Button } from '@/components/ui/button';
import { PaintGrid } from '@/components/ui/paint-grid';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const hours = Array.from({ length: 24 }, (_, h) => `${String(h).padStart(2, '0')}:00`);
// open 09:00 to 18:00 on weekdays, mornings on Saturday
const start = days.map((_, d) => hours.map((_, h) => (d < 5 ? (h >= 9 && h < 18 ? 2 : 0) : d === 5 && h >= 9 && h < 13 ? 1 : 0)));

export default function PaintGridDemo() {
  const [plan, setPlan] = React.useState<number[][]>(start);
  return (
    <div className="grid w-full max-w-3xl gap-3">
      <PaintGrid label="Support desk cover by hour" rows={days} cols={hours} levels={[{ label: 'Closed' }, { label: 'One agent' }, { label: 'Full team' }]} value={plan} onChange={setPlan} />
      <Button size="sm" variant="outline" className="justify-self-start" onClick={() => setPlan((p) => p.map((row, i) => (i > 0 && i < 5 ? [...p[0]!] : row)))}>Copy Monday to weekdays</Button>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-paint-grid>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/paint-grid.json

Source: https://befui.vercel.app/r/paint-grid.json (`files[0].content`).

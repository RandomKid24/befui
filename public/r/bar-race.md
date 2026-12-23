# Bar race (`bar-race`)

> Bars that re-sort and grow as time moves, frame by frame, with play and a scrubber. Shows who overtakes whom.

Group: Charts. See it work: https://befui.vercel.app/#/components/bar-race

## When to use it

- Shows: Horizontal bars ranked by value that re-sort and grow from one moment to the next.
- Read it: The top bar is the leader at that moment. Press play to watch who overtakes whom, or drag the scrubber to a date to stop on it.
- Use it for: Rankings that change over time: cities, brands, teams, repositories.
- Skip it when: Anything that must be read precisely, or only two moments (use a slope chart).

## Add it

```bash
npx github:RandomKid24/befui add bar-race
```

```tsx
import { BarRace } from '@/components/ui/bar-race';
```

The file lands in `src/components/ui/bar-race.tsx`.

## Props

### BarRace
Bars that re-sort and grow as time moves: one frame per step, the top `top` items shown, ranked by value. It plays by itself (once, when you press play or `autoplay` is on) and has a scrubber, so you can also drag to any moment. Honors reduced motion by jumping frames.

- `frames` (required): `RaceFrame[]`
- `top`: `number`, default `6`
- `interval`: `number`, default `900`. Milliseconds per frame
- `autoplay`: `boolean`, default `false`
- `format`: `(n: number) => string`, default `(n) => n.toLocaleString()`
- `className`: `string`

## Types

```ts
interface RaceFrame {
  /** Shown big in the corner, such as a year or month. */
  label: string;
  values: Record<string, number>;
}
```

## Example

```tsx
import { BarRace } from '@/components/ui/bar-race';

const series: Record<string, number[]> = {
  Pune: [210, 260, 320, 410, 520, 640], Mumbai: [480, 510, 540, 560, 590, 610], Delhi: [390, 430, 480, 540, 600, 690],
  Bengaluru: [300, 380, 470, 590, 720, 880], Chennai: [250, 280, 310, 350, 400, 450], Hyderabad: [180, 240, 330, 430, 560, 700],
};
const years = ['2021', '2022', '2023', '2024', '2025', '2026'];

export default function BarRaceDemo() {
  return <BarRace className="w-[36rem] max-w-full" top={5} format={(n) => `${n}K`} frames={years.map((label, i) => ({ label, values: Object.fromEntries(Object.entries(series).map(([k, v]) => [k, v[i]!])) }))} />;
}
```

## Without React

- HTML and htmx: `<bef-bar-race>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/bar-race.json

Source: https://befui.vercel.app/r/bar-race.json (`files[0].content`).

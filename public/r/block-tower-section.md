# Tower section (`block:tower-section`)

> An office tower cut open. Move the hour to see people come and go, find floors that are lit for nobody, and set the light and cooling timers to match.

A whole screen, Operations. See it work: https://befui.vercel.app/#/dashboards/tower-section

## When to use it

- Live operations. Others for this job: `block:turbine-check`, `block:incident-room` (an outage played back), `block:kitchen-pass`, `block:ward-board` (beds on a plan), `block:bus-depot`.

## Add it

```bash
npx github:RandomKid24/befui add block:tower-section
```

```tsx
import TowerSection from '@/blocks/tower-section';

<TowerSection />
```

The file lands in `src/blocks/tower-section.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md), [range-slider](https://befui.vercel.app/r/range-slider.md), [slider](https://befui.vercel.app/r/slider.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

## Types

```ts
type Floor = { n: string; who: string; cap: number; from: number; to: number; dip?: number };

type Timer = { light: [number, number]; cool: [number, number] };
```

## Functions

- `people(f: Floor, h: number)`: People on a floor during an hour: they arrive over two hours, thin out at lunch and leave over the last two.
- `wasted(f: Floor, t: Timer, what: keyof Timer)`: Hours a timer runs with nobody there. Cooling may start one hour early, so the floor is cool when people arrive.
- `matched(f: Floor): Timer`

Source: https://befui.vercel.app/r/block-tower-section.json (`files[0].content`).

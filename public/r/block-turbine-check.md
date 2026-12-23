# Turbine check (`block:turbine-check`)

> A wind turbine cut open. Pick a part to read it, then drag the repair over five days of wind: it says when nobody may climb, and what waiting costs in lost power.

A whole screen, Operations. See it work: https://befui.vercel.app/#/dashboards/turbine-check

## When to use it

- Live operations. Others for this job: `block:incident-room` (an outage played back), `block:kitchen-pass`, `block:ward-board` (beds on a plan), `block:bus-depot`, `block:tower-section`.

## Add it

```bash
npx github:RandomKid24/befui add block:turbine-check
```

```tsx
import TurbineCheck from '@/blocks/turbine-check';

<TurbineCheck />
```

The file lands in `src/blocks/turbine-check.tsx`. It comes with: [annotated-figure](https://befui.vercel.app/r/annotated-figure.md), [button](https://befui.vercel.app/r/button.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

## Functions

- `blocked(h: number, len: number): string | undefined`: What stops a repair of `len` hours from starting at `h`, or undefined when it is safe.
- `lost(h: number, len: number)`: Money lost by starting at `h`: reduced power until then, no power during the work.
- `safeStarts(len: number)`

Source: https://befui.vercel.app/r/block-turbine-check.json (`files[0].content`).

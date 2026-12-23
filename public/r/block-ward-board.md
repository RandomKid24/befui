# Ward board (`block:ward-board`)

> A hospital ward as its floor plan. Pick someone who is waiting and the beds that suit them light up, discharge and clean beds, and see if there will be room tonight.

A whole screen, Operations. See it work: https://befui.vercel.app/#/dashboards/ward-board

## When to use it

- Live operations (beds on a plan). Others for this job: `block:bus-depot`, `block:tower-section`, `block:turbine-check`, `block:incident-room` (an outage played back), `block:kitchen-pass`.

## Add it

```bash
npx github:RandomKid24/befui add block:ward-board
```

```tsx
import WardBoard from '@/blocks/ward-board';

<WardBoard />
```

The file lands in `src/blocks/ward-board.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-ward-board.json (`files[0].content`).

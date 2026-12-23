# Deal radar (`block:deal-radar`)

> Open deals circle today: the closer to the middle, the sooner they close, the bigger, the more they are worth. Drag one in or out to change its date, and warm up the ones nobody has called.

A whole screen, Sales. See it work: https://befui.vercel.app/dashboards/deal-radar

## When to use it

- CRM (deals by closing date). Others for this job: `block:revenue-studio` (the funnel as the screen), `block:lead-pipeline` (inbox and stages), `block:crm-desk`, `block:campaign-performance`, `block:sales-overview` (start here: deals by stage, calls, quotes).

## Add it

```bash
npx github:RandomKid24/befui add block:deal-radar
```

```tsx
import DealRadar from '@/blocks/deal-radar';

<DealRadar />
```

The file lands in `src/blocks/deal-radar.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [floating-stage](https://befui.vercel.app/r/floating-stage.md), [format](https://befui.vercel.app/r/format.md), [icons](https://befui.vercel.app/r/icons.md), [segmented](https://befui.vercel.app/r/segmented.md), [toast](https://befui.vercel.app/r/toast.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

## Props

### DealRadar
Wants every open deal, one row each. Pass [] while loading; a new array replaces what was changed on screen.

- `deals`: `Deal[]`, default `DEALS`
- `target`: `number`, default `TARGET`. What the next 30 days should bring in
- `onMove`: `(id: string, days: number) => void`. A deal was dragged, or moved with the arrow keys, to close in `days` days
- `onCalled`: `(id: string) => void`
- `onWon`: `(id: string, won: boolean) => void`. `won` is false when it is undone

## Types

```ts
type Deal = { id: string; who: string; what: string; rep: string; value: number; days: number; quiet: number; stage: string; odds: number; next: string };
```

## Functions

- `chance(d: Deal)`: The chance a deal closes: by its stage, and half that once nobody has spoken for two weeks.
- `forecast(deals: Deal[], days = 30)`: What the next `days` should bring in.
- `layout(deals: Deal[])`: Where every deal sits: each rep has an equal slice, and a deal keeps its angle in it, so it only ever moves in or out. With many deals the bubbles shrink, and deals that close together sit apart.

Source: https://befui.vercel.app/r/block-deal-radar.json (`files[0].content`).

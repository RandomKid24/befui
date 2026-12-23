# Train loader (`block:train-loader`)

> A freight train from the side, to scale. Pick a box and the wagons show where it may stand, or the rule that stops it: weight, sockets for cold boxes, distance between dangerous goods.

A whole screen, Operations. See it work: https://befui.vercel.app/dashboards/train-loader

## When to use it

- Stock, orders, delivery (what may stand where). Others for this job: `block:orders-overview` (start here: what runs out, what goes today), `stock-count`, `barcode-scan`, `block:warehouse-floor` (racks as a floor), `block:order-trail` (one order and its papers).

## Add it

```bash
npx github:RandomKid24/befui add block:train-loader
```

```tsx
import TrainLoader from '@/blocks/train-loader';

<TrainLoader />
```

The file lands in `src/blocks/train-loader.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

## Types

```ts
type Load = Record<string, { w: number; s: number }>;

type Box = { id: string; long?: boolean; t: number; kind: Kind; what: string; to: string };

type Kind = 'dry' | 'cold' | 'danger';
```

## Functions

- `refuse(load: Load, box: Box, w: number, s: number): string | undefined`: Why a box may not stand on a wagon at a slot, in the words of the yard. Undefined when it may.
- `loadRest(load: Load): Load`: Loads what is left: cold and dangerous boxes first, as they have the fewest places, then the heaviest. ponytail: greedy; it does not move boxes that already stand.

Source: https://befui.vercel.app/r/block-train-loader.json (`files[0].content`).

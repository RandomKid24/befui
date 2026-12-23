# Warehouse floor (`block:warehouse-floor`)

> Stock as a 3D floor of racks that fills the screen, with panels floating over it. Colour the racks by days left, money tied up or what is not moving, and build an order that fits each rack.

A whole screen, Operations. See it work: https://befui.vercel.app/dashboards/warehouse-floor

## When to use it

- Stock, orders, delivery (racks as a floor). Others for this job: `block:order-trail` (one order and its papers), `block:control-tower` (shipments on a map), `block:train-loader` (what may stand where), `block:orders-overview` (start here: what runs out, what goes today), `stock-count`.

## Add it

```bash
npx github:RandomKid24/befui add block:warehouse-floor
```

```tsx
import WarehouseFloor from '@/blocks/warehouse-floor';

<WarehouseFloor />
```

The file lands in `src/blocks/warehouse-floor.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [floating-stage](https://befui.vercel.app/r/floating-stage.md), [format](https://befui.vercel.app/r/format.md), [icons](https://befui.vercel.app/r/icons.md), [number-stepper](https://befui.vercel.app/r/number-stepper.md), [segmented](https://befui.vercel.app/r/segmented.md), [toast](https://befui.vercel.app/r/toast.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

## Props

### WarehouseFloor
Wants one row per rack, in floor order (12 are drawn at a time). Pass [] while loading; a new array replaces what is on order, the unsent order stays.

- `racks`: `Rack[]`, default `RACKS`
- `name`: `string`, default `'Kharadi warehouse'`
- `today`: `string`, default `TODAY`. yyyy-mm-dd
- `onOrder`: `(lines: { id: string; qty: number }[], placed: boolean) => void`. The lines of an order that was placed, by rack id. `placed` is false when it is undone

## Types

```ts
type Rack = { id: string; item: string; stock: number; room: number; use: number; wait: number; box: number; cost: number; idle: number; from: string; coming?: number };
```

## Functions

- `advice(r: Rack)`: Days until a rack is empty, how urgent that is, and how much to order: enough for 30 days, in full boxes, never more than fits.

Source: https://befui.vercel.app/r/block-warehouse-floor.json (`files[0].content`).

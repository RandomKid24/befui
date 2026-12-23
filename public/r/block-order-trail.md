# Order trail (`block:order-trail`)

> One sales order as papers floating on a canvas: deliveries, invoices and payments joined by lines as thick as the quantity. The missing steps are dashed, and one press makes the next paper.

A whole screen, Operations. See it work: https://befui.vercel.app/dashboards/order-trail

## When to use it

- Stock, orders, delivery (one order and its papers). Others for this job: `block:control-tower` (shipments on a map), `block:train-loader` (what may stand where), `block:orders-overview` (start here: what runs out, what goes today), `stock-count`, `barcode-scan`.

## Add it

```bash
npx github:RandomKid24/befui add block:order-trail
```

```tsx
import OrderTrail from '@/blocks/order-trail';

<OrderTrail />
```

The file lands in `src/blocks/order-trail.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [floating-stage](https://befui.vercel.app/r/floating-stage.md), [format](https://befui.vercel.app/r/format.md), [icons](https://befui.vercel.app/r/icons.md), [number-stepper](https://befui.vercel.app/r/number-stepper.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

## Types

```ts
type Order = { qty: number; price: number; stock: number; trips: Trip[] };

type Trip = { id: string; qty: number; day: string; bill?: { id: string; paid: number; late: number } };
```

## Functions

- `trail({ qty, price, trips }: Order)`: Where the order's money stands. You can only bill what was sent, and only collect what was billed.

Source: https://befui.vercel.app/r/block-order-trail.json (`files[0].content`).

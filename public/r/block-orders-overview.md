# Orders and stock (`block:orders-overview`)

> The first screen for whoever sends and buys. It draws the next four weeks of each item: how long it lasts, when new stock is here and the days without it. Also orders to send, deliveries coming in, sent on time and stock that is not moving.

A whole screen, Daily work. See it work: https://befui.vercel.app/dashboards/orders-overview

## When to use it

- Stock, orders, delivery (start here: what runs out, what goes today). Others for this job: `stock-count`, `barcode-scan`, `block:warehouse-floor` (racks as a floor), `block:order-trail` (one order and its papers), `block:control-tower` (shipments on a map).

## Add it

```bash
npx github:RandomKid24/befui add block:orders-overview
```

```tsx
import OrdersOverview from '@/blocks/orders-overview';

<OrdersOverview />
```

The file lands in `src/blocks/orders-overview.tsx`. It comes with: [format](https://befui.vercel.app/r/format.md), [icons](https://befui.vercel.app/r/icons.md), [select](https://befui.vercel.app/r/select.md), [work-screen](https://befui.vercel.app/r/work-screen.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

## Props

### OrdersOverview
The first screen for whoever sends and buys. Wants orders, stock and purchases as plain rows and works out what runs out, what goes today and what is late. `onAct` is called when something is sent, ordered, asked for or received; give back new rows when it is saved.

- `orders`: `Order[]`, default `DEMO_ORDERS`
- `stock`: `Stock[]`, default `DEMO_STOCK`
- `purchases`: `Purchase[]`, default `DEMO_BUYS`
- `today`: `string`, default `TODAY`
- `onAct`: `(act: Act, id: string) => void`

## Types

```ts
interface Order { id: string; customer: string; branch: string; items: string; amount: number; promised: string; sent?: string }

interface Stock { id: string; item: string; branch: string; left: number; perDay: number; wait: number; cost: number }

interface Purchase { id: string; supplier: string; stock: string; qty: number; due: string; amount: number }

type Act = 'send' | 'order' | 'ask' | 'receive';
```

## Functions

- `runway(s: Stock, today: string, coming?: Purchase)`: How many days an item lasts, in how many days new stock is here (on its way, or if you order today), and how many days lie between: the days without it. `order` is enough for the wait and two weeks after.

Source: https://befui.vercel.app/r/block-orders-overview.json (`files[0].content`).

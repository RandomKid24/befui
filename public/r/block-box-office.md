# Box office (`block:box-office`)

> One performance seen as its seats. Sell, hold and release on the plan, find seats side by side, and set a price for each part of the house against a forecast of opening night.

A whole screen, Operations. See it work: https://befui.vercel.app/dashboards/box-office

## When to use it

- Bookings and seats. Others for this job: `seat-map`, `event-calendar`.

## Add it

```bash
npx github:RandomKid24/befui add block:box-office
```

```tsx
import BoxOffice from '@/blocks/box-office';

<BoxOffice />
```

The file lands in `src/blocks/box-office.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md), [seat-map](https://befui.vercel.app/r/seat-map.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

## Types

```ts
type Zone = { id: string; name: string; base: number; perDay: number; steep: number };
```

## Functions

- `willSell(z: Zone, price: number, free: number)`: Seats a zone will still sell by opening night at a price. Dearer than usual sells slower, by how much that zone minds.
- `bestPrice(z: Zone, free: number)`: The price, in steps of 50, that brings in the most from the seats left.

Source: https://befui.vercel.app/r/block-box-office.json (`files[0].content`).

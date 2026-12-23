# Control tower (`block:control-tower`)

> A logistics view where the map is the whole screen. Shipments move along their routes while the list, the shipment detail and the status totals float over it.

A whole screen, Operations. See it work: https://befui.vercel.app/dashboards/control-tower

## When to use it

- Stock, orders, delivery (shipments on a map). Others for this job: `block:train-loader` (what may stand where), `block:orders-overview` (start here: what runs out, what goes today), `stock-count`, `barcode-scan`, `block:warehouse-floor` (racks as a floor).

## Add it

```bash
npx github:RandomKid24/befui add block:control-tower
```

```tsx
import ControlTower from '@/blocks/control-tower';

<ControlTower />
```

The file lands in `src/blocks/control-tower.tsx`. The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-control-tower.json (`files[0].content`).

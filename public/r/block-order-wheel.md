# Order wheel (`block:order-wheel`)

> The menu is a wheel, cut off by the edge of the screen. Turn it from new to delivered and the orders of that stage stand along its curve, the longest wait first and late ones marked. Pick one, send it on, and the wheel counts again.

A whole screen, App layouts. See it work: https://befui.vercel.app/dashboards/order-wheel

## When to use it

- App frame: sidebar, top bar and page (a finished screen on it). Others for this job: `flood-shell` (the page is the progress bar), `block:admin-shell` (plain), `block:top-nav-layout` (plain, no sidebar), `app-shell`, `cutout-shell` (dark sidebar, the page is cut out of the frame).
- Stock, orders, delivery (orders by stage, send them on). Others for this job: `stock-count`, `barcode-scan`, `stock-report`, `order-tracker`, `order-pipeline-table`.

## Add it

```bash
npx github:RandomKid24/befui add block:order-wheel
```

```tsx
import OrderWheel from '@/blocks/order-wheel';

<OrderWheel />
```

The file lands in `src/blocks/order-wheel.tsx`. It comes with: [avatar](https://befui.vercel.app/r/avatar.md), [button](https://befui.vercel.app/r/button.md), [dial-shell](https://befui.vercel.app/r/dial-shell.md), [format](https://befui.vercel.app/r/format.md), [icons](https://befui.vercel.app/r/icons.md), [theme-toggle](https://befui.vercel.app/r/theme-toggle.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

## Props

### OrderWheel
Orders by where they are. Turn the wheel to a stage: its orders stand along the curve, and the one you pick lies beside them, ready to be sent on.

- `orders`: `readonly WheelOrder[]`, default `demoOrders`
- `stages`: `readonly WheelStage[]`, default `STAGES`
- `stage`: `string`, default `'packing'`
- `name`: `string`, default `'Parcel & Co'`
- `user`: `string`, default `'Ivy Costa'`
- `onMove`: `(order: string, to: string) => void`
- `className`: `string`, default `'h-[max(42rem,min(56rem,100dvh-2.5rem))] rounded-[2rem]'`

## Types

```ts
interface WheelOrder { id: string; customer: string; place: string; stage: string; /** Hours at this stage. */ waits: number; lines: readonly { item: string; qty: number; price: number }[] }

interface WheelStage { id: string; label: string; /** What the button says that sends an order to the next stage. None at the end. */ next?: string; /** Hours an order may stay here. */ limit?: number }
```

Source: https://befui.vercel.app/r/block-order-wheel.json (`files[0].content`).

# Order tracker (`order-tracker`)

> Delivery progress as steps joined by a line that fills up to the current one. Horizontal on wide screens, vertical on phones.

Group: Commerce. See it work: https://befui.vercel.app/components/order-tracker

## When to use it

- Shop and payment. Others for this job: `credit-card`, `pricing-card`, `pricing-comparison`, `rating-breakdown`, `testimonial-card`.
- Stock, orders, delivery. Others for this job: `order-pipeline-table`, `block:office-desk` (start here: which order waits for which item), `block:order-wheel` (orders by stage, send them on), `stock-count`, `barcode-scan`.

## Add it

```bash
npx github:RandomKid24/befui add order-tracker
```

```tsx
import { OrderTracker } from '@/components/ui/order-tracker';
```

The file lands in `src/components/ui/order-tracker.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### OrderTracker
Delivery or progress tracker: steps joined by a line that fills up to the current one (Ordered, Packed, Shipped, Out for delivery, Delivered). `current` is the index of the step in progress; earlier steps show a tick, the current one pulses, later ones are dimmed. Horizontal on wide screens, vertical on phones, or force it with `orientation`. The line fills in on first render.

- `steps` (required): `TrackerStep[]`
- `current` (required): `number`
- `orientation`: `'auto' | 'horizontal' | 'vertical'`, default `'auto'`
- `className`: `string`

## Types

```ts
interface TrackerStep {
  label: string;
  /** Short line under the label, e.g. a place. */
  description?: string;
  /** When it happened, e.g. "12 Oct, 4:30 pm". Leave off for steps still ahead. */
  time?: string;
  icon?: React.ReactNode;
}
```

## Example

```tsx
import { OrderTracker } from '@/components/ui/order-tracker';

export default function OrderTrackerDemo() {
  return (
    <OrderTracker
      className="w-[40rem] max-w-full"
      current={2}
      steps={[
        { label: 'Ordered', time: '10 Oct, 9:12 am' },
        { label: 'Packed', time: '10 Oct, 6:40 pm' },
        { label: 'Shipped', description: 'Pune hub', time: '11 Oct, 8:05 am' },
        { label: 'Out for delivery' },
        { label: 'Delivered' },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-order-tracker>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/order-tracker.json
- Flutter: `BefOrderStep`, `BefOrderTracker`, added with `npx github:RandomKid24/befui add order-tracker --flutter`

Source: https://befui.vercel.app/r/order-tracker.json (`files[0].content`).

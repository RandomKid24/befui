# Order summary (`order-summary`)

> Cart lines with subtotal, discount, shipping, tax and total computed for you. Slots for a coupon field and a checkout button.

Group: Commerce. See it work: https://befui.vercel.app/components/order-summary

## When to use it

- Shop and payment. Others for this job: `order-tracker`, `credit-card`, `pricing-card`, `pricing-comparison`, `rating-breakdown`.

## Add it

```bash
npx github:RandomKid24/befui add order-summary
```

```tsx
import { OrderSummary } from '@/components/ui/order-summary';
```

The file lands in `src/components/ui/order-summary.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### OrderSummary
Cart or checkout summary: line items, then subtotal, discount, shipping, tax and total. Totals are computed from `lines`. `discount` is an amount off; `shipping` of 0 shows Free; `taxRate` is 0.18 for 18%. Put a CouponInput in `children`, a button in `action`.

- `lines` (required): `OrderLine[]`
- `discount`: `number`, default `0`
- `shipping`: `number`
- `taxRate`: `number`, default `0`
- `currency`: `string`, default `'INR'`
- `locale`: `string`, default `'en-IN'`
- `title`: `string`, default `'Order summary'`
- `action`: `React.ReactNode`
- `children`: `React.ReactNode`
- `className`: `string`

## Types

```ts
interface OrderLine {
  id: string;
  name: string;
  detail?: string;
  qty: number;
  price: number;
  image?: string;
}
```

## Example

```tsx
import * as React from 'react';
import { Button } from '@/components/ui/button';
import { CouponInput } from '@/components/ui/coupon-input';
import { OrderSummary, type OrderLine } from '@/components/ui/order-summary';

const lines: OrderLine[] = [
  { id: '1', name: 'Wireless keyboard', detail: 'Graphite · UK layout', qty: 1, price: 3499 },
  { id: '2', name: 'Noise-cancelling headphones', detail: 'Midnight blue', qty: 2, price: 8999 },
  { id: '3', name: 'Standing desk mat', qty: 1, price: 1299 },
];

export default function OrderSummaryDemo() {
  const [code, setCode] = React.useState<string>();
  return (
    <OrderSummary
      lines={lines}
      discount={code ? 250 : 0}
      shipping={0}
      taxRate={0.18}
      action={<Button className="w-full" size="lg">Place order</Button>}
    >
      <CouponInput applied={code} hint={code && 'You save ₹250'} onApply={(c) => { const ok = c === 'FESTIVE250'; if (ok) setCode(c); return ok; }} onRemove={() => setCode(undefined)} />
    </OrderSummary>
  );
}
```

## Without React

- HTML and htmx: `<bef-order-summary>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/order-summary.json
- Flutter: `BefOrderLine`, `BefOrderSummary`, added with `npx github:RandomKid24/befui add order-summary --flutter`

Source: https://befui.vercel.app/r/order-summary.json (`files[0].content`).

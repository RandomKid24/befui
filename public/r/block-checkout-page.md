# Checkout page (`block:checkout-page`)

> Delivery address form with validation, shipping options, coupon code and a live order summary.

A whole screen, Shop. See it work: https://befui.vercel.app/blocks/checkout-page

## When to use it

- Shop. Others for this job: `block:invoice-page`, `block:store-day` (start here for shops with a counter: the day, shifts, shelves, cash), `block:ecommerce-dashboard` (online shop).

## Add it

```bash
npx github:RandomKid24/befui add block:checkout-page
```

```tsx
import CheckoutPage from '@/blocks/checkout-page';

<CheckoutPage />
```

The file lands in `src/blocks/checkout-page.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [card](https://befui.vercel.app/r/card.md), [coupon-input](https://befui.vercel.app/r/coupon-input.md), [input](https://befui.vercel.app/r/input.md), [label](https://befui.vercel.app/r/label.md), [order-summary](https://befui.vercel.app/r/order-summary.md), [radio-group](https://befui.vercel.app/r/radio-group.md), [toast](https://befui.vercel.app/r/toast.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-checkout-page.json (`files[0].content`).

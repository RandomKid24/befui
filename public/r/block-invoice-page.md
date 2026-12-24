# Invoice page (`block:invoice-page`)

> A full invoice with print, download and send actions.

A whole screen, Shop. See it work: https://befui.vercel.app/blocks/invoice-page

## When to use it

- Shop. Others for this job: `block:store-day` (start here for shops with a counter: the day, shifts, shelves, cash), `block:ecommerce-dashboard` (online shop), `block:checkout-page`.

## Add it

```bash
npx github:RandomKid24/befui add block:invoice-page
```

```tsx
import InvoicePage from '@/blocks/invoice-page';

<InvoicePage />
```

The file lands in `src/blocks/invoice-page.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md), [invoice](https://befui.vercel.app/r/invoice.md), [toast](https://befui.vercel.app/r/toast.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-invoice-page.json (`files[0].content`).

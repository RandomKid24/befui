# Ledger ops (`block:ledger-ops`)

> A dense finance screen with top navigation: metric strips, revenue and costs with series toggles, costs by category and a filterable, sortable invoice table.

A whole screen, Money. See it work: https://befui.vercel.app/dashboards/ledger-ops

## When to use it

- Money and accounts (invoices and costs). Others for this job: `block:wealth-review`, `block:property-desk`, `block:trading-desk`, `block:accounts-overview` (start here: the bank balance ahead, bills, GST), `block:cash-ahead` (which payment can wait).

## Add it

```bash
npx github:RandomKid24/befui add block:ledger-ops
```

```tsx
import LedgerOps from '@/blocks/ledger-ops';

<LedgerOps />
```

The file lands in `src/blocks/ledger-ops.tsx`. It comes with: [avatar](https://befui.vercel.app/r/avatar.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-ledger-ops.json (`files[0].content`).

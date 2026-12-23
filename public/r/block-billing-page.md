# Billing page (`block:billing-page`)

> Current plan with seat and storage usage bars, payment method card and an invoice history table.

A whole screen, Account. See it work: https://befui.vercel.app/#/blocks/billing-page

## When to use it

- Users, roles, keys, billing. Others for this job: `block:settings-page`, `block:profile-page`, `block:notifications-page`, `permission-matrix`, `block:user-management`.

## Add it

```bash
npx github:RandomKid24/befui add block:billing-page
```

```tsx
import BillingPage from '@/blocks/billing-page';

<BillingPage />
```

The file lands in `src/blocks/billing-page.tsx`. It comes with: [badge](https://befui.vercel.app/r/badge.md), [button](https://befui.vercel.app/r/button.md), [card](https://befui.vercel.app/r/card.md), [icons](https://befui.vercel.app/r/icons.md), [progress](https://befui.vercel.app/r/progress.md), [table](https://befui.vercel.app/r/table.md), [toast](https://befui.vercel.app/r/toast.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-billing-page.json (`files[0].content`).

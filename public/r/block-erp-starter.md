# ERP starter (`block:erp-starter`)

> A small working app: sign in, overview, bills with a list, a printable bill and a GST bill form, stock count and accounts. All screens share one set of data, so a payment on a bill shows everywhere. One command adds all of it.

A whole screen, Starters. See it work: https://befui.vercel.app/blocks/erp-starter

## When to use it

- A whole small ERP or business app (start here: sign in, overview, bills with a GST form and print, stock count, accounts, all on the same data, added with one command).

## Add it

```bash
npx github:RandomKid24/befui add block:erp-starter
```

```tsx
import ErpStarter from '@/blocks/erp-starter';

<ErpStarter />
```

The file lands in `src/blocks/erp-starter.tsx`. It comes with: [amount-words](https://befui.vercel.app/r/amount-words.md), [app-shell](https://befui.vercel.app/r/app-shell.md), [badge](https://befui.vercel.app/r/badge.md), [block:accounts-overview](https://befui.vercel.app/r/block-accounts-overview.md), [block:owner-overview](https://befui.vercel.app/r/block-owner-overview.md), [button](https://befui.vercel.app/r/button.md), [currency-input](https://befui.vercel.app/r/currency-input.md), [data-table](https://befui.vercel.app/r/data-table.md), [format](https://befui.vercel.app/r/format.md), [icons](https://befui.vercel.app/r/icons.md), [input](https://befui.vercel.app/r/input.md), [invoice-entry](https://befui.vercel.app/r/invoice-entry.md), [print-sheet](https://befui.vercel.app/r/print-sheet.md), [segmented](https://befui.vercel.app/r/segmented.md), [sidebar](https://befui.vercel.app/r/sidebar.md), [stock-count](https://befui.vercel.app/r/stock-count.md), [theme-toggle](https://befui.vercel.app/r/theme-toggle.md), [toast](https://befui.vercel.app/r/toast.md), [user-menu](https://befui.vercel.app/r/user-menu.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

## Props

### ErpStarter
A small ERP to start from: sign in, overview, bills (list, one bill, new bill), stock count and accounts, all on the same data. `user` is who is signed in at the start; pass null to begin with the sign-in page.

- `user`: `string | null`, default `'asha@woodline.example'`

Source: https://befui.vercel.app/r/block-erp-starter.json (`files[0].content`).

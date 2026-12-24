# Office desk (`block:office-desk`)

> Orders, bills, stock and customers open as tabs, and two of them stand side by side. See an order wait for an item, open the item beside it, receive the goods, and watch the order turn ready. The first page shows two weeks of money due above the days and orders to send below them.

A whole screen, App layouts. See it work: https://befui.vercel.app/dashboards/office-desk

## When to use it

- App frame: sidebar, top bar and page (a finished screen on it). Others for this job: `horizon-shell` (no sidebar, a chart behind the top bar), `block:cash-ahead` (a finished screen on it), `shelf-shell` (pages side by side like books, no sidebar), `block:people-shelf` (a finished screen on it), `dial-shell` (the menu is a big wheel).
- ERP or business home screen, company overview (start here: orders, bills, stock and customers in tabs, two side by side). Others for this job: `block:cash-ahead` (the bank balance ahead), `work-screen` (figures, charts, rows and decisions from your own data), `block:analytics-dashboard` (cards people arrange themselves, from a list of orders), `block:team-pulse`.
- Stock, orders, delivery (start here: which order waits for which item). Others for this job: `block:order-wheel` (orders by stage, send them on), `stock-count`, `barcode-scan`, `stock-report`, `order-tracker`.

## Add it

```bash
npx github:RandomKid24/befui add block:office-desk
```

```tsx
import OfficeDesk from '@/blocks/office-desk';

<OfficeDesk />
```

The file lands in `src/blocks/office-desk.tsx`. It comes with: [avatar](https://befui.vercel.app/r/avatar.md), [button](https://befui.vercel.app/r/button.md), [format](https://befui.vercel.app/r/format.md), [icons](https://befui.vercel.app/r/icons.md), [tabs-shell](https://befui.vercel.app/r/tabs-shell.md), [theme-toggle](https://befui.vercel.app/r/theme-toggle.md), [toast](https://befui.vercel.app/r/toast.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

## Props

### OfficeDesk
The desk of a small trading company. Every order, bill, item and customer opens in a tab, and two of them can stand side by side: see an order wait for an item, open the item next to it, order more, and watch the order get its goods. One set of records, so both sides always agree.

- `data`: `OfficeDeskData`
- `tabs`: `TabsState`. The open pages. Save them, and people find their desk as they left it
- `onTabs`: `(next: TabsState) => void`
- `onAct`: `(act: OfficeDeskAct) => void`
- `className`: `string`, default `'h-[max(38rem,min(60rem,100dvh-2.5rem))] rounded-[1.75rem]'`

## Types

```ts
interface OfficeDeskData { name: string; user: string; today: string; items: readonly DeskItem[]; customers: readonly DeskCustomer[]; orders: readonly DeskOrder[]; bills: readonly DeskBill[] }

interface DeskItem { id: string; name: string; unit: string; stock: number; /** On its way from the supplier. */ coming?: number; price: number }

interface DeskCustomer { id: string; name: string; person: string; phone: string }

interface DeskOrder { id: string; customer: string; day: string; /** Day it was promised for. */ due: string; lines: readonly { item: string; qty: number }[]; sent?: boolean }

interface DeskBill { id: string; customer: string; order?: string; due: string; amount: number; paid: number }

interface TabsState { open: readonly string[]; active: string; beside?: string }

type OfficeDeskAct = { kind: 'send'; order: string } | { kind: 'restock'; item: string; qty: number } | { kind: 'paid'; bill: string; amount: number };
```

## Functions

- `share(items: readonly DeskItem[], orders: readonly DeskOrder[])`: What each open order can get from the shelf, first promised first served. `short` is what is still missing.
- `demoData(today: string): OfficeDeskData`

Source: https://befui.vercel.app/r/block-office-desk.json (`files[0].content`).

# Owner overview (`block:owner-overview`)

> The first screen of an ERP. Five figures, each with its chart, a plain sentence and its rows: sales, money received, unpaid bills, orders to send and low stock. A side column lists what needs a decision, and works from your own rows.

A whole screen, Daily work. See it work: https://befui.vercel.app/#/dashboards/owner-overview

## When to use it

- ERP or business home screen, company overview (start here: figures, chart, table and a list of decisions, from your own rows). Others for this job: `block:analytics-dashboard`, `block:sales-dashboard`, `block:finance-dashboard`, `block:team-pulse`.

## Add it

```bash
npx github:RandomKid24/befui add block:owner-overview
```

```tsx
import OwnerOverview from '@/blocks/owner-overview';

<OwnerOverview />
```

The file lands in `src/blocks/owner-overview.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [drawer](https://befui.vercel.app/r/drawer.md), [format](https://befui.vercel.app/r/format.md), [icons](https://befui.vercel.app/r/icons.md), [search-input](https://befui.vercel.app/r/search-input.md), [segmented](https://befui.vercel.app/r/segmented.md), [select](https://befui.vercel.app/r/select.md), [table](https://befui.vercel.app/r/table.md), [toast](https://befui.vercel.app/r/toast.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

## Props

### OwnerOverview
The first screen an owner opens. Wants plain rows (invoices, payments, open orders, stock, approvals) and works everything else out. `onAct` is called when something is approved, refused, reminded, sent or ordered; give back new `books` when it is saved.

- `books`: `Books`, default `DEMO`
- `today`: `string`, default `TODAY`
- `target`: `number`, default `9_000_000`
- `onAct`: `(act: Act, id: string) => void`

## Types

```ts
interface Books { invoices: Invoice[]; payments: Payment[]; orders: Order[]; stock: Stock[]; approvals: Approval[] }

interface Invoice { id: string; customer: string; branch: string; day: string; due: string; amount: number; paid: number }

interface Payment { id: string; invoice: string; customer: string; branch: string; day: string; way: string; amount: number }

interface Order { id: string; customer: string; branch: string; promised: string; items: string; amount: number }

interface Stock { id: string; item: string; branch: string; left: number; perDay: number; wait: number; ordered?: boolean }

interface Approval { id: string; what: string; from: string; amount: number }

type Act = 'approve' | 'refuse' | 'remind' | 'send' | 'order';
```

## Functions

- `periodOf(period: Period, today: string)`: The days a period covers, and the days it is compared with. "This month" is compared with the same days of last month.
- `stockAdvice(s: Stock)`: How long an item lasts, whether it runs out before new stock can arrive, and how many to order for the wait plus two weeks.
- `csvCell(v: string | number)`: Safe for spreadsheets: quotes are doubled, and a cell cannot start a formula.

Source: https://befui.vercel.app/r/block-owner-overview.json (`files[0].content`).

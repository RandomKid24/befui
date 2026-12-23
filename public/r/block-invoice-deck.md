# Invoice deck (`block:invoice-deck`)

> Unpaid invoices stand one behind the other, the latest payers in front. Pull one forward, remind them or note the date they promised, and see at once whether the money is there on salary day.

A whole screen, Money. See it work: https://befui.vercel.app/dashboards/invoice-deck

## When to use it

- Money and accounts (who owes what, by days late). Others for this job: `block:ledger-ops` (invoices and costs), `block:wealth-review`, `block:property-desk`, `block:trading-desk`, `block:accounts-overview` (start here: the bank balance ahead, bills, GST).

## Add it

```bash
npx github:RandomKid24/befui add block:invoice-deck
```

```tsx
import InvoiceDeck from '@/blocks/invoice-deck';

<InvoiceDeck />
```

The file lands in `src/blocks/invoice-deck.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [floating-stage](https://befui.vercel.app/r/floating-stage.md), [format](https://befui.vercel.app/r/format.md), [icons](https://befui.vercel.app/r/icons.md), [segmented](https://befui.vercel.app/r/segmented.md), [toast](https://befui.vercel.app/r/toast.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

## Props

### InvoiceDeck
Will there be enough on the day of the big payment, and whom to ask for money first. Wants the unpaid invoices, the bank balance and what goes out each week.

- `invoices`: `Invoice[]`, default `START`
- `bank`: `number`, default `BANK`
- `plan`: `Week[]`, default `WEEKS`. The coming weeks, this one first. The one with the largest `out` is the big payment
- `big`: `string`, default `'Salaries'`. What the big payment is for
- `onRemind`: `(id: string) => void`
- `onPromise`: `(id: string, week?: number) => void`. They said when they will pay: the week, or nothing when that was taken back
- `onPaid`: `(id: string, paid: boolean) => void`. `paid` is false when it is undone

## Types

```ts
type Invoice = { id: string; who: string; what: string; amount: number; late: number; reminded: number; today?: boolean; promised?: number };

type Week = { label: string; out: number };
```

## Functions

- `cash(invoices: Invoice[], bank = BANK, weeks = WEEKS)`: Money left at the end of each week. Only paid and promised money counts, never hope.
- `worthChasing(invoices: Invoice[], gap: number)`: The fewest late invoices, largest first, that would close a gap. All of them if even that is not enough.
- `nextStep(i: Invoice)`: Kind for a week, firm for a month, then pick up the phone. A promise is left alone.

Source: https://befui.vercel.app/r/block-invoice-deck.json (`files[0].content`).

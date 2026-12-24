# Accounts (`block:accounts-overview`)

> The first screen for whoever keeps the books. The bank balance for the next eight weeks with its lowest day, worked out from bills, salaries, GST and how late each customer usually pays. Also bills to collect and pay, GST and bank lines to match.

A whole screen, Daily work. See it work: https://befui.vercel.app/dashboards/accounts-overview

## When to use it

- Money and accounts (start here: the bank balance ahead, bills, GST). Others for this job: `block:cash-ahead` (which payment can wait), `invoice-entry` (GST bill), `journal-entry`, `amount-words`, `entry-lines` (typing any list of lines).

## Add it

```bash
npx github:RandomKid24/befui add block:accounts-overview
```

```tsx
import AccountsOverview from '@/blocks/accounts-overview';

<AccountsOverview />
```

The file lands in `src/blocks/accounts-overview.tsx`. It comes with: [format](https://befui.vercel.app/r/format.md), [work-screen](https://befui.vercel.app/r/work-screen.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

## Props

### AccountsOverview
The first screen for whoever keeps the books. Wants the bank balance, bills both ways, the regular payments, GST and unmatched bank lines, and works out the lowest day ahead. `onAct` is called when a bill is paid, a customer reminded, a bank line matched or GST filed; give back new `accounts` when it is saved.

- `accounts`: `Accounts`, default `DEMO`
- `today`: `string`, default `TODAY`
- `safe`: `number`, default `1_000_000`
- `onAct`: `(act: Act, id: string) => void`

## Types

```ts
interface Accounts { bank: number; invoices: Invoice[]; bills: Bill[]; regular: Regular[]; lines: Line[]; gst: Gst[] }

interface Invoice { id: string; customer: string; day: string; due: string; amount: number; paid: number; slow?: number }

interface Bill { id: string; supplier: string; what: string; due: string; amount: number; paid: number }

interface Regular { id: string; what: string; dayOfMonth: number; amount: number }

interface Line { id: string; day: string; text: string; amount: number; fits?: string }

interface Gst { month: string; charged: number; credit: number; due: string; filed?: boolean }

type Act = 'pay' | 'remind' | 'match' | 'file';

interface Move { id: string; day: string; what: string; more: string; amount: number }
```

## Functions

- `moves(a: Pick<Accounts, 'invoices' | 'bills' | 'regular' | 'gst'>, today: string, end: string): Move[]`: Everything that will move the bank balance until `end`. Customers pay when they usually do; what is already later than that is counted a week from now.
- `forecast(bank: number, list: readonly Move[], today: string, days: number)`: The balance at the end of each day from today, and its lowest day.

Source: https://befui.vercel.app/r/block-accounts-overview.json (`files[0].content`).

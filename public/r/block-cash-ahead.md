# Cash ahead (`block:cash-ahead`)

> No sidebar: the top of the page is the bank balance from edge to edge, with the bar floating in it, and the figure moves into the bar when you scroll. Slide along the line to any day of the next six weeks. If money runs short, it names the payment that can wait, and the line moves at once.

A whole screen, App layouts. See it work: https://befui.vercel.app/dashboards/cash-ahead

## When to use it

- App frame: sidebar, top bar and page (a finished screen on it). Others for this job: `shelf-shell` (pages side by side like books, no sidebar), `block:people-shelf` (a finished screen on it), `dial-shell` (the menu is a big wheel), `block:order-wheel` (a finished screen on it), `flood-shell` (the page is the progress bar).
- ERP or business home screen, company overview (the bank balance ahead). Others for this job: `work-screen` (figures, charts, rows and decisions from your own data), `block:analytics-dashboard` (cards people arrange themselves, from a list of orders), `block:team-pulse`, `block:office-desk` (start here: orders, bills, stock and customers in tabs, two side by side).
- Money and accounts (start here: the bank balance ahead, and which payment can wait). Others for this job: `invoice-entry` (GST bill), `journal-entry`, `amount-words`, `entry-lines` (typing any list of lines), `print-sheet`.

## Add it

```bash
npx github:RandomKid24/befui add block:cash-ahead
```

```tsx
import CashAhead from '@/blocks/cash-ahead';

<CashAhead />
```

The file lands in `src/blocks/cash-ahead.tsx`. It comes with: [avatar](https://befui.vercel.app/r/avatar.md), [button](https://befui.vercel.app/r/button.md), [format](https://befui.vercel.app/r/format.md), [horizon-shell](https://befui.vercel.app/r/horizon-shell.md), [icons](https://befui.vercel.app/r/icons.md), [theme-toggle](https://befui.vercel.app/r/theme-toggle.md), [toast](https://befui.vercel.app/r/toast.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

## Props

### CashAhead
What the bank will hold in the next six weeks. Move along the line to any day, let a payment wait a week, and the line shows at once whether that is enough.

- `data`: `CashAheadData`
- `page`: `string`, default `'home'`
- `onNavigate`: `(page: string) => void`
- `shifts`: `Shifts`. Payments that wait, in days. Save them to keep the plan
- `onShifts`: `(next: Shifts) => void`
- `onAct`: `(act: CashAheadAct) => void`
- `className`: `string`, default `'h-[max(40rem,min(60rem,100dvh-2.5rem))] rounded-[2rem]'`

## Types

```ts
interface CashAheadData { name: string; user: string; today: string; /** What the bank held at the end of each past day. The last one is now. */ past: readonly number[]; moves: readonly Move[]; /** You do not want to go below this. */ keep: number }

interface Move { id: string; who: string; what: string; day: string; amount: number; fixed?: boolean }

type Shifts = Readonly<Record<string, number>>;

type CashAheadAct = { kind: 'shift'; move: string; days: number };
```

## Functions

- `ahead(data: Pick<CashAheadData, 'today' | 'past' | 'moves'>, shifts: Shifts = {}, days = AHEAD): number[]`: What the bank holds at the end of each day from today on. Money that is late, or due today, is counted tomorrow.
- `fix(data: CashAheadData, shifts: Shifts = {}): { move: Move; days: number } | undefined`: The smallest wait that keeps the bank above `keep`: one payment, one to four weeks.
- `demoData(today: string): CashAheadData`

Source: https://befui.vercel.app/r/block-cash-ahead.json (`files[0].content`).

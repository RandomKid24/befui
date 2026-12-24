# Store day (`block:store-day`)

> The day of a chain of shops on one clock. Drag it back and every number is the one of that hour. The headline is the filter, shifts are pulled longer when the counter is short, shelves show when they run empty and which shop can help, and the day ends on a till receipt you count, print and share.

A whole screen, Daily work. See it work: https://befui.vercel.app/dashboards/store-day

## When to use it

- Shop (start here for shops with a counter: the day, shifts, shelves, cash). Others for this job: `block:ecommerce-dashboard` (online shop), `block:checkout-page`, `block:invoice-page`.

## Add it

```bash
npx github:RandomKid24/befui add block:store-day
```

```tsx
import StoreDay from '@/blocks/store-day';

<StoreDay />
```

The file lands in `src/blocks/store-day.tsx`. It comes with: [area-chart](https://befui.vercel.app/r/area-chart.md), [button](https://befui.vercel.app/r/button.md), [currency-input](https://befui.vercel.app/r/currency-input.md), [drawer](https://befui.vercel.app/r/drawer.md), [format](https://befui.vercel.app/r/format.md), [icons](https://befui.vercel.app/r/icons.md), [print-sheet](https://befui.vercel.app/r/print-sheet.md), [search-input](https://befui.vercel.app/r/search-input.md), [select](https://befui.vercel.app/r/select.md), [toast](https://befui.vercel.app/r/toast.md), [work-screen](https://befui.vercel.app/r/work-screen.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

## Props

### StoreDay
The day of one shop or of all of them, on one clock. Drag it back and every number on the page is the one of that hour.

- `data`: `StoreDayData`. Leave it out to see the demo. A new object replaces what is on screen
- `perPerson`: `number`, default `30`. Bills one person can take in an hour
- `onDay`: `(day: string) => void`. Called with yyyy-mm-dd when somebody goes to another day. Without it there are no arrows
- `onAct`: `(act: StoreAct) => void`

## Types

```ts
interface StoreDayData {
  day: string; now: number; open: number; close: number;
  shops: readonly Shop[]; bills: readonly Bill[]; shifts: readonly Shift[]; stock: readonly Stock[];
  /** For each shop, the sales of every half hour on the same weekday of the past weeks, one list for each week. */
  usual: Readonly<Record<string, readonly (readonly number[])[]>>;
}

interface Shop { id: string; name: string; /** Cash in the drawer at opening. */ float: number; /** Cash counted at closing, once somebody has. */ counted?: number }

interface Bill { id: string; shop: string; at: number; amount: number; pay: Pay; items: readonly (readonly [name: string, qty: number])[] }

type Pay = 'upi' | 'cash' | 'card';

interface Shift { id: string; who: string; shop: string; from: number; to: number }

interface Stock {
  id: string; item: string; shop: string;
  /** On the shelf at opening, and how many go on a usual day. */
  had: number; usual: number;
  /** Deliveries today. A negative one left for another shop. */
  comes?: readonly { at: number; qty: number }[];
}

type StoreAct =
  | { kind: 'shift'; shift: string; until: number }
  | { kind: 'bring'; item: string; qty: number; from: string; to: string }
  | { kind: 'order'; item: string; qty: number; to: string }
  | { kind: 'close'; shop: string; counted: number; short: number };
```

## Functions

- `halves(bills: readonly Bill[], open: number, close: number)`: Sales of every half hour from opening.
- `usualDay(weeks: readonly (readonly number[])[], n: number)`: The lowest, middle and highest of the past weeks for every half hour.
- `doneBy(mids: readonly number[], open: number, at: number)`: How much of a usual day is done at this time.
- `pace(got: number, done: number, whole: number)`: Today against the usual day. The first bills of the morning say little, so a tenth of a usual day is mixed in.
- `shelf(s: Stock, sold: readonly { at: number; qty: number }[], at: number, open: number, close: number, share: (t: number) => number)`: How many are on the shelf through the day: counted up to `at`, expected after it. `share` says how much of a usual day is done, from 0 to 1.
- `counter(shifts: readonly Shift[], bills: readonly number[], open: number, perPerson: number)`: People at the counter in every hour, and how many it takes.
- `gaps(hours: ReturnType<typeof counter>, at: number)`: The hours after `at` with too few people, neighbours joined.
- `whoStays(shifts: readonly Shift[], gap: { to: number }, at: number)`: Who could stay for a gap: still there now, leaves last before it ends, and not over ten hours.
- `demoDay(day: string): StoreDayData`

Source: https://befui.vercel.app/r/block-store-day.json (`files[0].content`).

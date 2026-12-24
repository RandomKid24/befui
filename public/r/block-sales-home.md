# Sales home (`block:sales-home`)

> A page cut out of a dark frame: the menu item you are on flows into the page, and the corners of the cards make room for their buttons. Inside is the day of somebody who sells: what is won this month, calls and visits to tick off, and open deals by stage. Press a stage and the list follows; move a deal on and every figure moves with it.

A whole screen, App layouts. See it work: https://befui.vercel.app/dashboards/sales-home

## When to use it

- App frame: sidebar, top bar and page (a finished screen on it). Others for this job: `tabs-shell` (records as tabs, two side by side, for ERP), `block:office-desk` (a finished screen on it), `horizon-shell` (no sidebar, a chart behind the top bar), `block:cash-ahead` (a finished screen on it), `shelf-shell` (pages side by side like books, no sidebar).
- CRM (start here: one seller, one day, deals by stage). Others for this job: `block:goal-flood` (the month against its goal), `block:crm-desk` (totals, pipeline and people), `block:revenue-studio` (the funnel as the screen), `block:analytics-dashboard`.

## Add it

```bash
npx github:RandomKid24/befui add block:sales-home
```

```tsx
import SalesHome from '@/blocks/sales-home';

<SalesHome />
```

The file lands in `src/blocks/sales-home.tsx`. It comes with: [avatar](https://befui.vercel.app/r/avatar.md), [button](https://befui.vercel.app/r/button.md), [cutout-shell](https://befui.vercel.app/r/cutout-shell.md), [format](https://befui.vercel.app/r/format.md), [icons](https://befui.vercel.app/r/icons.md), [theme-toggle](https://befui.vercel.app/r/theme-toggle.md), [toast](https://befui.vercel.app/r/toast.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

## Props

### SalesHome
The home screen of somebody who sells: what was won, where the open deals stand, which one to move today. Press a stage and the list follows.

- `data`: `SalesHomeData`
- `page`: `string`, default `'home'`
- `onNavigate`: `(page: string) => void`. Called with the menu item. Without it the menu shows the same data as a list
- `onAct`: `(act: SalesHomeAct) => void`
- `className`: `string`, default `'h-[max(40rem,min(58rem,100dvh-2.5rem))] rounded-[2rem]'`

## Types

```ts
interface SalesHomeData { name: string; user: string; today: string; deals: readonly Deal[]; tasks: readonly Task[]; /** Won in each of the last months, this one last. */ won: readonly { label: string; value: number }[] }

interface Deal { id: string; who: string; person: string; what: string; value: number; /** Place in STAGES. */ stage: number; /** Day it should close, '2026-03-14'. */ close: string; next: string }

interface Task { id: string; at: string; who: string; what: string; done?: boolean }

type SalesHomeAct = { kind: 'stage'; deal: string; stage: number } | { kind: 'won'; deal: string } | { kind: 'done'; task: string; done: boolean };
```

## Functions

- `demoData(today: string): SalesHomeData`

Source: https://befui.vercel.app/r/block-sales-home.json (`files[0].content`).

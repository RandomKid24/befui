# Sales and CRM (`block:sales-overview`)

> The first screen for whoever sells. Every open deal is a block as wide as its amount on the stage it has reached, the quiet ones are marked, and beside it are the calls to make, the quotes to chase and why deals were lost.

A whole screen, Daily work. See it work: https://befui.vercel.app/dashboards/sales-overview

## When to use it

- CRM (start here: deals by stage, calls, quotes). Others for this job: `block:sales-home` (one seller, one day), `block:deal-radar` (deals by closing date), `block:revenue-studio` (the funnel as the screen), `block:lead-pipeline` (inbox and stages), `block:crm-desk`.

## Add it

```bash
npx github:RandomKid24/befui add block:sales-overview
```

```tsx
import SalesOverview from '@/blocks/sales-overview';

<SalesOverview />
```

The file lands in `src/blocks/sales-overview.tsx`. It comes with: [format](https://befui.vercel.app/r/format.md), [select](https://befui.vercel.app/r/select.md), [work-screen](https://befui.vercel.app/r/work-screen.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

## Props

### SalesOverview
The first screen for whoever sells. Wants your deals as plain rows and works out who to call, which quotes to chase and what has gone quiet. `onAct` is called when someone was called, a quote was chased or a call was planned; give back new `deals` when it is saved.

- `deals`: `Deal[]`, default `DEMO`
- `today`: `string`, default `TODAY`
- `target`: `number`, default `4_500_000`
- `onAct`: `(act: Act, id: string) => void`

## Types

```ts
interface Deal {
  id: string; company: string; what: string; owner: string; amount: number; stage: Stage;
  /** The day it reached this stage: the day of the quote, the win or the loss. */
  since: string;
  /** The last day anyone spoke with them. */
  spoke: string;
  /** The day of the next call or visit, if there is one. */
  next?: string;
  /** Why it was lost. */
  why?: string;
}

type Stage = 'new' | 'talking' | 'quote' | 'agreed' | 'won' | 'lost';

type Act = 'called' | 'chased' | 'planned';
```

## Functions

- `isQuiet(d: Deal, today: string, days = 14)`: Nobody has spoken with them for two weeks and no call is planned.

Source: https://befui.vercel.app/r/block-sales-overview.json (`files[0].content`).

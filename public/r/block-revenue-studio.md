# Revenue studio (`block:revenue-studio`)

> The sales funnel as five very large hatched bars. Ask what happens if a few more of every hundred went on at one step, and the money, the goal and the reasons they stop all answer.

A whole screen, Sales. See it work: https://befui.vercel.app/dashboards/revenue-studio

## When to use it

- CRM (the funnel as the screen). Others for this job: `block:lead-pipeline` (inbox and stages), `block:crm-desk`, `block:campaign-performance`, `block:sales-overview` (start here: deals by stage, calls, quotes), `block:deal-radar` (deals by closing date).

## Add it

```bash
npx github:RandomKid24/befui add block:revenue-studio
```

```tsx
import RevenueStudio from '@/blocks/revenue-studio';

<RevenueStudio />
```

The file lands in `src/blocks/revenue-studio.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [floating-stage](https://befui.vercel.app/r/floating-stage.md), [format](https://befui.vercel.app/r/format.md), [icons](https://befui.vercel.app/r/icons.md), [number-stepper](https://befui.vercel.app/r/number-stepper.md), [select](https://befui.vercel.app/r/select.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

## Props

### RevenueStudio
Wants the steps in order, with how many got that far. It works out where most stop and what a change would bring.

- `steps`: `Step[]`, default `STEPS`
- `deal`: `number`, default `550_000`. What one paid order brings in on average
- `goal`: `number`, default `30_000_000`. What the period should bring in
- `period`: `string`, default `'This quarter'`
- `onRemind`: `(step: string) => void`. Someone wants to write to everyone who waits too long at a step

## Types

```ts
interface Step { name: string; many: string; next: string; n: number; waiting: number[]; why: [string, number][] }
```

## Functions

- `whatIf(counts: readonly number[], step: number, more: number)`: The whole funnel again if `more` of every 100 at one step went on. Later steps keep their own rate.
- `bestStep(counts: readonly number[], more: number)`: The step where the same effort brings in the most paid orders.

Source: https://befui.vercel.app/r/block-revenue-studio.json (`files[0].content`).

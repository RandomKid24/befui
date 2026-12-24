# Goal flood (`block:goal-flood`)

> The month against its goal, as large as the screen. The page fills with blue up to where you are and cuts the number in two colours. Every stripe is one day of sales, a dashed line says where today should be, and picking a person moves the flood to their goal.

A whole screen, App layouts. See it work: https://befui.vercel.app/dashboards/goal-flood

## When to use it

- App frame: sidebar, top bar and page (a finished screen on it). Others for this job: `block:admin-shell` (plain), `block:top-nav-layout` (plain, no sidebar), `app-shell`, `cutout-shell` (dark sidebar, the page is cut out of the frame), `block:sales-home` (a finished screen on it).
- CRM (the month against its goal). Others for this job: `block:crm-desk` (totals, pipeline and people), `block:revenue-studio` (the funnel as the screen), `block:analytics-dashboard`, `block:sales-home` (start here: one seller, one day, deals by stage).

## Add it

```bash
npx github:RandomKid24/befui add block:goal-flood
```

```tsx
import GoalFlood from '@/blocks/goal-flood';

<GoalFlood />
```

The file lands in `src/blocks/goal-flood.tsx`. It comes with: [avatar](https://befui.vercel.app/r/avatar.md), [flood-shell](https://befui.vercel.app/r/flood-shell.md), [format](https://befui.vercel.app/r/format.md), [theme-toggle](https://befui.vercel.app/r/theme-toggle.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

## Props

### GoalFlood
The month against its goal, as large as the screen. Every stripe of the blue is one day of sales, as wide as what it brought. Pick a person and the flood goes to where they are.

- `data`: `GoalFloodData`
- `person`: `string`, default `''`
- `className`: `string`, default `'h-[max(40rem,min(56rem,100dvh-2.5rem))] rounded-[2rem]'`

## Types

```ts
interface GoalFloodData {
  name: string; user: string; today: string;
  people: readonly { id: string; name: string; goal: number }[];
  sales: readonly { day: string; person: string; amount: number }[];
}
```

## Functions

- `demoData(today: string): GoalFloodData`

Source: https://befui.vercel.app/r/block-goal-flood.json (`files[0].content`).

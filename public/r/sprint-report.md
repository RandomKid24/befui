# Sprint report (`sprint-report`)

> Sprint report built around a burndown chart with an ideal line, plus committed, completed and spilled points, a velocity strip, and what shipped and slipped.

Group: Reports. See it work: https://befui.vercel.app/#/components/sprint-report

## When to use it

- Reports to read or print. Others for this job: `incident-report`, `audit-report`, `inspection-report`, `test-report`, `lab-report`.

## Add it

```bash
npx github:RandomKid24/befui add sprint-report
```

```tsx
import { SprintReport } from '@/components/ui/sprint-report';
```

The file lands in `src/components/ui/sprint-report.tsx`. It comes with: [report-view](https://befui.vercel.app/r/report-view.md), [table](https://befui.vercel.app/r/table.md).

## Props

### SprintReport
Sprint report: committed, completed and spilled points up top, a burndown chart (dashed ideal line, real remaining-work line), a velocity strip, and a table each for what shipped and what slipped with the reason.

- `team` (required): `string`
- `sprint` (required): `string`
- `dates` (required): `string`
- `goal` (required): `string`
- `committed` (required): `number`. Story points committed at the start
- `remaining` (required): `number[]`. Points left at the end of each day, starting with day 0. Stop at today for a sprint in progress
- `days` (required): `number`
- `done` (required): `SprintItem[]`
- `spilled`: `SprintItem[]`
- `velocity`: `number[]`. Completed points of earlier sprints, oldest first
- `className`: `string`

## Types

```ts
interface SprintItem { title: string; points: number; /** Why it was not finished. */ reason?: string }
```

## Example

```tsx
import { SprintReport } from '@/components/ui/sprint-report';

export default function SprintReportDemo() {
  return (
    <SprintReport
      team="Storefront"
      sprint="S24"
      dates="2 to 13 Nov 2026"
      goal="Customers can pay with UPI and see the order status without refreshing."
      committed={42}
      days={10}
      remaining={[42, 42, 39, 36, 36, 30, 27, 21, 15, 9, 6]}
      velocity={[34, 38, 31, 40]}
      done={[
        { title: 'UPI payment option', points: 13 },
        { title: 'Order status page', points: 8 },
        { title: 'Retry failed payments', points: 8 },
        { title: 'Fix cart badge count', points: 2 },
        { title: 'Tidy checkout copy', points: 5 },
      ]}
      spilled={[
        { title: 'Refund request form', points: 4, reason: 'Waiting on finance for the refund rules.' },
        { title: 'Push notifications', points: 2, reason: 'Needs the mobile team; started late.' },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-sprint-report>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/sprint-report.json

Source: https://befui.vercel.app/r/sprint-report.json (`files[0].content`).

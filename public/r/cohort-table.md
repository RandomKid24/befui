# Cohort table (`cohort-table`)

> Retention triangle: a row per signup group, a column per period, each cell the percent still active and tinted by it.

Group: Tables. See it work: https://befui.vercel.app/#/components/cohort-table

## When to use it

- Shows: A triangle of percentages: one row per group of users by when they joined, one column per period since.
- Read it: Each cell is the percent of that group still active after that many periods; darker is better. Read across a row to see one group decay, down a column to see whether newer groups retain better than older ones. Hover a cell for the head count.
- Use it for: Subscription and product retention by signup month, repeat purchases, class attendance.
- Skip it when: Fewer than four groups, or data with no clear start date per user.

## Add it

```bash
npx github:RandomKid24/befui add cohort-table
```

```tsx
import { CohortTable } from '@/components/ui/cohort-table';
```

The file lands in `src/components/ui/cohort-table.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### CohortTable
Retention triangle: a row per group of users (by signup month), a column per period since they joined, each cell the percent still active and tinted by it (darker is better). Older groups have more cells, which makes the triangle. Hover a cell for the head count.

- `cohorts` (required): `Cohort[]`
- `periodLabel`: `string`, default `'Month'`
- `className`: `string`

## Types

```ts
interface Cohort {
  /** Row label, such as the signup month. */
  label: string;
  /** Size of the group when it started. */
  size: number;
  /** Percent still active after 0, 1, 2... periods. The first is usually 100. A cohort that is younger has fewer entries. */
  retention: number[];
}
```

## Example

```tsx
import { CohortTable } from '@/components/ui/cohort-table';

export default function CohortTableDemo() {
  return (
    <CohortTable
      className="w-[40rem] max-w-full"
      cohorts={[
        { label: 'May 2026', size: 1240, retention: [100, 62, 48, 41, 37, 34] },
        { label: 'Jun 2026', size: 1410, retention: [100, 66, 51, 44, 40] },
        { label: 'Jul 2026', size: 1580, retention: [100, 64, 50, 43] },
        { label: 'Aug 2026', size: 1722, retention: [100, 69, 55] },
        { label: 'Sep 2026', size: 1895, retention: [100, 71] },
        { label: 'Oct 2026', size: 2010, retention: [100] },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-cohort-table>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/cohort-table.json

Source: https://befui.vercel.app/r/cohort-table.json (`files[0].content`).

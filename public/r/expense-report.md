# Expense report (`expense-report`)

> Employee expense claim: total, amount payable and missing receipts up top, then itemised lines with a receipt flag and totals by category.

Group: Reports. See it work: https://befui.vercel.app/#/components/expense-report

## When to use it

- Reports to read or print. Others for this job: `stock-report`, `attendance-report`, `timesheet-report`, `payroll-summary`, `performance-review`.

## Add it

```bash
npx github:RandomKid24/befui add expense-report
```

```tsx
import { ExpenseReport } from '@/components/ui/expense-report';
```

The file lands in `src/components/ui/expense-report.tsx`. It comes with: [report-view](https://befui.vercel.app/r/report-view.md).

## Props

### ExpenseReport
Employee expense claim: headline total and amount payable, itemised lines with receipt flags, and totals by category.

- `organization` (required): `string`
- `title` (required): `string`
- `period` (required): `string`. e.g. "1 to 31 October 2026"
- `number`: `string`. Report number or reference
- `generated`: `string`
- `className`: `string`
- `employee` (required): `{ name: string; id?: string; department?: string }`
- `lines` (required): `ExpenseLine[]`
- `advance`: `number`, default `0`. Cash advance already paid, taken off the amount payable
- `currency`: `string`, default `'INR'`
- `locale`: `string`, default `'en-IN'`

## Types

```ts
interface ExpenseLine { date: string; category: string; description: string; amount: number; /** False flags the line as missing a receipt. */ receipt?: boolean }
```

## Example

```tsx
import { ExpenseReport } from '@/components/ui/expense-report';

export default function ExpenseReportDemo() {
  return (
    <ExpenseReport
      organization="Kiran Foods Pvt Ltd"
      title="Expense claim"
      period="Pune trip, 12 to 14 October 2026"
      number="EXP-0412"
      generated="16 Oct 2026"
      employee={{ name: 'Rohan Desai', id: 'KF-0231', department: 'Sales' }}
      advance={5000}
      lines={[
        { date: '12 Oct', category: 'Travel', description: 'Train, Mumbai to Pune', amount: 1450 },
        { date: '12 Oct', category: 'Hotel', description: 'Two nights, Hotel Sapphire', amount: 6800 },
        { date: '13 Oct', category: 'Meals', description: 'Client dinner, four people', amount: 3200 },
        { date: '13 Oct', category: 'Local travel', description: 'Cabs, three rides', amount: 1180, receipt: false },
        { date: '14 Oct', category: 'Travel', description: 'Train, Pune to Mumbai', amount: 1450 },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-expense-report>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/expense-report.json

Source: https://befui.vercel.app/r/expense-report.json (`files[0].content`).

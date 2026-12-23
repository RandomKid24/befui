# Payroll summary (`payroll-summary`)

> Payroll summary screen: gross, deductions and net up top, then basic, allowances, gross, deductions and net pay per person with totals and net pay by department.

Group: Reports. See it work: https://befui.vercel.app/#/components/payroll-summary

## When to use it

- Reports to read or print. Others for this job: `performance-review`, `project-status-report`, `sprint-report`, `incident-report`, `audit-report`.

## Add it

```bash
npx github:RandomKid24/befui add payroll-summary
```

```tsx
import { PayrollSummary } from '@/components/ui/payroll-summary';
```

The file lands in `src/components/ui/payroll-summary.tsx`. It comes with: [report-view](https://befui.vercel.app/r/report-view.md).

## Props

### PayrollSummary
Monthly payroll summary: gross, deductions and net pay per person, column totals, and a gross-to-net split by department.

- `organization` (required): `string`
- `title` (required): `string`
- `period` (required): `string`. e.g. "1 to 31 October 2026"
- `number`: `string`. Report number or reference
- `generated`: `string`
- `className`: `string`
- `rows` (required): `PayrollRow[]`
- `currency`: `string`, default `'INR'`
- `locale`: `string`, default `'en-IN'`
- `note`: `string`. Shown under the totals, e.g. the bank file reference or payment date

## Types

```ts
interface PayrollRow {
  name: string;
  department?: string;
  basic: number;
  allowances: number;
  /** Tax, provident fund and other cuts. */
  deductions: number;
}
```

## Example

```tsx
import { PayrollSummary } from '@/components/ui/payroll-summary';

export default function PayrollSummaryDemo() {
  return (
    <PayrollSummary
      organization="Kiran Foods Pvt Ltd"
      title="Payroll summary"
      period="October 2026"
      number="PAY-2026-10"
      generated="28 Oct 2026"
      note="Salaries are paid on 31 October by bank transfer."
      rows={[
        { name: 'Meera Joshi', department: 'Accounts', basic: 52000, allowances: 14000, deductions: 9800 },
        { name: 'Rohan Desai', department: 'Sales', basic: 38000, allowances: 12000, deductions: 6400 },
        { name: 'Anita Rao', department: 'Sales', basic: 61000, allowances: 17000, deductions: 12100 },
        { name: 'Imran Shaikh', department: 'Dispatch', basic: 31000, allowances: 8000, deductions: 4700 },
        { name: 'Kavita Nair', department: 'Warehouse', basic: 27000, allowances: 6500, deductions: 3900 },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-payroll-summary>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/payroll-summary.json

Source: https://befui.vercel.app/r/payroll-summary.json (`files[0].content`).

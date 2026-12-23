# Timesheet report (`timesheet-report`)

> Timesheet report: total and billable hours up top, then hours per project per day with row and column totals and a shortfall against expected hours.

Group: Reports. See it work: https://befui.vercel.app/#/components/timesheet-report

## When to use it

- Reports to read or print. Others for this job: `payroll-summary`, `performance-review`, `project-status-report`, `sprint-report`, `incident-report`.

## Add it

```bash
npx github:RandomKid24/befui add timesheet-report
```

```tsx
import { TimesheetReport } from '@/components/ui/timesheet-report';
```

The file lands in `src/components/ui/timesheet-report.tsx`. It comes with: [report-view](https://befui.vercel.app/r/report-view.md).

## Props

### TimesheetReport
Weekly timesheet: hours per project per day with row and column totals, billable share, and a shortfall against the expected hours.

- `organization` (required): `string`
- `title` (required): `string`
- `period` (required): `string`. e.g. "1 to 31 October 2026"
- `number`: `string`. Report number or reference
- `generated`: `string`
- `className`: `string`
- `employee` (required): `{ name: string; role?: string }`
- `days` (required): `string[]`. Column headings, e.g. ["Mon 9", "Tue 10"...]
- `rows` (required): `TimesheetRow[]`
- `expected`: `number`. Hours expected for the period, to flag a shortfall

## Types

```ts
interface TimesheetRow { project: string; /** Hours for each day of the week, in order. */ hours: number[]; billable?: boolean }
```

## Example

```tsx
import { TimesheetReport } from '@/components/ui/timesheet-report';

export default function TimesheetReportDemo() {
  return (
    <TimesheetReport
      organization="Kiran Foods Pvt Ltd"
      title="Weekly timesheet"
      period="9 to 13 November 2026"
      number="TS-4521"
      generated="14 Nov 2026"
      employee={{ name: 'Meera Joshi', role: 'Senior accountant' }}
      days={['Mon', 'Tue', 'Wed', 'Thu', 'Fri']}
      expected={40}
      rows={[
        { project: 'Month-end close', hours: [4, 5, 6, 3, 0], billable: false },
        { project: 'Client audit support', hours: [3, 2, 2, 4, 5], billable: true },
        { project: 'GST filing', hours: [0, 1, 0, 1, 3], billable: true },
        { project: 'Team meetings', hours: [1, 1, 1, 1, 1] },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-timesheet-report>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/timesheet-report.json

Source: https://befui.vercel.app/r/timesheet-report.json (`files[0].content`).

# Attendance report (`attendance-report`)

> Attendance report screen: headline attendance, absences and hours, then a table with present, absent, late, leave and attendance percent per person, with totals.

Group: Reports. See it work: https://befui.vercel.app/#/components/attendance-report

## When to use it

- Reports to read or print. Others for this job: `timesheet-report`, `payroll-summary`, `performance-review`, `project-status-report`, `sprint-report`.

## Add it

```bash
npx github:RandomKid24/befui add attendance-report
```

```tsx
import { AttendanceReport } from '@/components/ui/attendance-report';
```

The file lands in `src/components/ui/attendance-report.tsx`. It comes with: [report-view](https://befui.vercel.app/r/report-view.md), [table](https://befui.vercel.app/r/table.md).

## Props

### AttendanceReport
Monthly attendance report: headline attendance and absences, then one row per person with present, absent, late, leave, hours and an attendance percent that turns red under 90.

- `organization` (required): `string`
- `title` (required): `string`
- `period` (required): `string`. e.g. "1 to 31 October 2026"
- `number`: `string`. Report number or reference
- `generated`: `string`
- `className`: `string`
- `rows` (required): `AttendanceRow[]`
- `workingDays` (required): `number`. Working days in the period, to work out attendance percent

## Types

```ts
interface AttendanceRow {
  name: string;
  role?: string;
  present: number;
  absent: number;
  late: number;
  leave: number;
  /** Total hours worked. */
  hours: number;
}
```

## Example

```tsx
import { AttendanceReport } from '@/components/ui/attendance-report';

export default function AttendanceReportDemo() {
  return (
    <AttendanceReport
      organization="Kiran Foods Pvt Ltd"
      title="Attendance report"
      period="October 2026"
      number="HR-ATT-10"
      generated="1 Nov 2026"
      workingDays={22}
      rows={[
        { name: 'Meera Joshi', role: 'Accounts', present: 21, absent: 0, late: 1, leave: 0, hours: 178 },
        { name: 'Rohan Desai', role: 'Warehouse', present: 16, absent: 3, late: 3, leave: 0, hours: 141 },
        { name: 'Anita Rao', role: 'Sales', present: 18, absent: 0, late: 0, leave: 4, hours: 150 },
        { name: 'Imran Shaikh', role: 'Dispatch', present: 20, absent: 1, late: 1, leave: 0, hours: 169 },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-attendance-report>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/attendance-report.json

Source: https://befui.vercel.app/r/attendance-report.json (`files[0].content`).

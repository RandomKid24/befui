# Sales report (`sales-report`)

> Sales report screen: revenue, orders and average order up top, a breakdown table with each share of revenue, top products and a summary.

Group: Reports. See it work: https://befui.vercel.app/#/components/sales-report

## When to use it

- Reports to read or print. Others for this job: `expense-report`, `stock-report`, `attendance-report`, `timesheet-report`, `payroll-summary`.

## Add it

```bash
npx github:RandomKid24/befui add sales-report
```

```tsx
import { SalesReport } from '@/components/ui/sales-report';
```

The file lands in `src/components/ui/sales-report.tsx`. It comes with: [report-view](https://befui.vercel.app/r/report-view.md), [table](https://befui.vercel.app/r/table.md).

## Props

### SalesReport
Sales report: headline revenue, orders and average order, a breakdown table with each row's share of revenue, top products and a closing summary.

- `organization` (required): `string`
- `title` (required): `string`
- `period` (required): `string`. e.g. "1 to 31 October 2026"
- `number`: `string`. Report number or reference
- `generated`: `string`
- `className`: `string`
- `breakdown` (required): `SalesRow[]`. Regions, channels or reps. Share of total is worked out for you
- `breakdownLabel`: `string`, default `'Region'`
- `topProducts`: `SalesRow[]`
- `summary`: `string`
- `currency`: `string`, default `'INR'`
- `locale`: `string`, default `'en-IN'`

## Types

```ts
interface SalesRow { name: string; orders: number; revenue: number }
```

## Example

```tsx
import { SalesReport } from '@/components/ui/sales-report';

export default function SalesReportDemo() {
  return (
    <SalesReport
      organization="Kiran Foods Pvt Ltd"
      title="Monthly sales report"
      period="1 to 31 October 2026"
      number="SR-2026-10"
      generated="2 Nov 2026"
      breakdown={[
        { name: 'West', orders: 1840, revenue: 4820000 },
        { name: 'South', orders: 1260, revenue: 3150000 },
        { name: 'North', orders: 980, revenue: 2410000 },
        { name: 'East', orders: 420, revenue: 960000 },
      ]}
      topProducts={[
        { name: 'Cold-pressed groundnut oil, 1 L', orders: 1120, revenue: 2240000 },
        { name: 'Stone-ground atta, 5 kg', orders: 960, revenue: 1680000 },
        { name: 'Jaggery cubes, 500 g', orders: 730, revenue: 880000 },
      ]}
      summary="Revenue grew in the West and South. The East region is small but its orders per customer are the highest of the four. Oil and atta together made up 38% of revenue."
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-sales-report>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/sales-report.json

Source: https://befui.vercel.app/r/sales-report.json (`files[0].content`).

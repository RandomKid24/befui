# Stock report (`stock-report`)

> Inventory report: on hand against reorder level, value per item, Low and Out flags and a list of what to reorder.

Group: Reports. See it work: https://befui.vercel.app/components/stock-report

## When to use it

- Reports to read or print. Others for this job: `attendance-report`, `timesheet-report`, `payroll-summary`, `performance-review`, `project-status-report`.
- Stock, orders, delivery. Others for this job: `order-tracker`, `order-pipeline-table`, `block:office-desk` (start here: which order waits for which item), `block:order-wheel` (orders by stage, send them on), `stock-count`.

## Add it

```bash
npx github:RandomKid24/befui add stock-report
```

```tsx
import { StockReport } from '@/components/ui/stock-report';
```

The file lands in `src/components/ui/stock-report.tsx`. It comes with: [report-view](https://befui.vercel.app/r/report-view.md).

## Props

### StockReport
Inventory report: each item with quantity, reorder level and value. Items under their reorder level read "Low", empty ones "Out", and a short list of what to reorder follows the table.

- `organization` (required): `string`
- `title` (required): `string`
- `period` (required): `string`. e.g. "1 to 31 October 2026"
- `number`: `string`. Report number or reference
- `generated`: `string`
- `className`: `string`
- `items` (required): `StockItem[]`
- `currency`: `string`, default `'INR'`
- `locale`: `string`, default `'en-IN'`

## Types

```ts
interface StockItem { sku: string; name: string; onHand: number; reorderAt: number; unitCost: number }
```

## Example

```tsx
import { StockReport } from '@/components/ui/stock-report';

export default function StockReportDemo() {
  return (
    <StockReport
      organization="Kiran Foods Pvt Ltd"
      title="Stock report"
      period="As of 31 October 2026"
      number="INV-2026-10"
      generated="1 Nov 2026"
      items={[
        { sku: 'OIL-GN-1L', name: 'Groundnut oil, 1 L', onHand: 640, reorderAt: 300, unitCost: 180 },
        { sku: 'ATA-SG-5K', name: 'Stone-ground atta, 5 kg', onHand: 210, reorderAt: 250, unitCost: 240 },
        { sku: 'JAG-CB-500', name: 'Jaggery cubes, 500 g', onHand: 0, reorderAt: 120, unitCost: 65 },
        { sku: 'GHE-DS-500', name: 'Desi ghee, 500 ml', onHand: 380, reorderAt: 150, unitCost: 410 },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-stock-report>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/stock-report.json

Source: https://befui.vercel.app/r/stock-report.json (`files[0].content`).

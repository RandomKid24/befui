# Balance sheet (`balance-sheet`)

> Balance sheet as a statement table: totals of assets, liabilities and equity up top, then each section with subtotals and a check that it balances.

Group: Reports. See it work: https://befui.vercel.app/#/components/balance-sheet

## When to use it

- Reports to read or print. Others for this job: `sales-report`, `expense-report`, `stock-report`, `attendance-report`, `timesheet-report`.

## Add it

```bash
npx github:RandomKid24/befui add balance-sheet
```

```tsx
import { BalanceSheet } from '@/components/ui/balance-sheet';
```

The file lands in `src/components/ui/balance-sheet.tsx`. It comes with: [report-view](https://befui.vercel.app/r/report-view.md).

## Props

### BalanceSheet
Balance sheet as at a date: assets, then liabilities and equity, each with subtotals. The footer says whether assets equal liabilities plus equity, and by how much if not.

- `organization` (required): `string`
- `title` (required): `string`
- `period` (required): `string`. e.g. "1 to 31 October 2026"
- `number`: `string`. Report number or reference
- `generated`: `string`
- `className`: `string`
- `assets` (required): `BalanceSection[]`
- `liabilities` (required): `BalanceSection[]`
- `equity` (required): `BalanceSection[]`
- `currency`: `string`, default `'INR'`
- `locale`: `string`, default `'en-IN'`

## Types

```ts
interface BalanceSection { title: string; lines: BalanceLine[] }

interface BalanceLine { label: string; amount: number }
```

## Example

```tsx
import { BalanceSheet } from '@/components/ui/balance-sheet';

export default function BalanceSheetDemo() {
  return (
    <BalanceSheet
      organization="Kiran Foods Pvt Ltd"
      title="Balance sheet"
      period="As at 30 September 2026"
      number="FS-BS-Q2"
      generated="8 Oct 2026"
      assets={[
        { title: 'Current assets', lines: [{ label: 'Cash and bank', amount: 6200000 }, { label: 'Receivables', amount: 4100000 }, { label: 'Inventory', amount: 3850000 }] },
        { title: 'Fixed assets', lines: [{ label: 'Plant and machinery', amount: 9400000 }, { label: 'Vehicles', amount: 2100000 }, { label: 'Less depreciation', amount: -3300000 }] },
      ]}
      liabilities={[
        { title: 'Current liabilities', lines: [{ label: 'Payables', amount: 3600000 }, { label: 'GST payable', amount: 520000 }] },
        { title: 'Long-term liabilities', lines: [{ label: 'Term loan', amount: 6000000 }] },
      ]}
      equity={[
        { title: 'Owners equity', lines: [{ label: 'Share capital', amount: 5000000 }, { label: 'Retained earnings', amount: 7230000 }] },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-balance-sheet>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/balance-sheet.json

Source: https://befui.vercel.app/r/balance-sheet.json (`files[0].content`).

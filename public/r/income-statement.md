# Income statement (`income-statement`)

> Profit and loss report: income and expense sections, totals and net profit, with a last-period column and percent change. Negatives in brackets.

Group: Reports. See it work: https://befui.vercel.app/#/components/income-statement

## When to use it

- Reports to read or print. Others for this job: `balance-sheet`, `sales-report`, `expense-report`, `stock-report`, `attendance-report`.

## Add it

```bash
npx github:RandomKid24/befui add income-statement
```

```tsx
import { IncomeStatement } from '@/components/ui/income-statement';
```

The file lands in `src/components/ui/income-statement.tsx`. It comes with: [report-view](https://befui.vercel.app/r/report-view.md).

## Props

### IncomeStatement
Profit and loss statement: income, expenses, subtotals and net profit, with an optional last-period column and change. Negatives show in brackets.

- `organization` (required): `string`
- `title` (required): `string`
- `period` (required): `string`. e.g. "1 to 31 October 2026"
- `number`: `string`. Report number or reference
- `generated`: `string`
- `className`: `string`
- `income` (required): `StatementSection[]`. Income sections first, then cost sections
- `expenses` (required): `StatementSection[]`
- `currency`: `string`, default `'INR'`
- `locale`: `string`, default `'en-IN'`
- `previousLabel`: `string`. Column heading for the previous period. Leave out to hide the comparison
- `notes`: `string`

## Types

```ts
interface StatementSection { title: string; lines: StatementLine[] }

interface StatementLine { label: string; amount: number; /** Same line last period, for the comparison column. */ previous?: number }
```

## Example

```tsx
import { IncomeStatement } from '@/components/ui/income-statement';

export default function IncomeStatementDemo() {
  return (
    <IncomeStatement
      organization="Kiran Foods Pvt Ltd"
      title="Income statement"
      period="Quarter ended 30 September 2026"
      number="FS-Q2"
      generated="8 Oct 2026"
      previousLabel="Last quarter"
      income={[
        { title: 'Sales', lines: [{ label: 'Retail', amount: 9200000, previous: 8400000 }, { label: 'Wholesale', amount: 5100000, previous: 5300000 }] },
        { title: 'Other income', lines: [{ label: 'Interest', amount: 140000, previous: 120000 }] },
      ]}
      expenses={[
        { title: 'Cost of goods', lines: [{ label: 'Raw material', amount: 7300000, previous: 6900000 }, { label: 'Packaging', amount: 820000, previous: 790000 }] },
        { title: 'Operating', lines: [{ label: 'Salaries', amount: 3100000, previous: 3000000 }, { label: 'Rent and utilities', amount: 640000, previous: 640000 }, { label: 'Marketing', amount: 910000, previous: 540000 }] },
      ]}
      notes="Marketing was up because of the festival campaign. Wholesale fell after two distributors paused orders."
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-income-statement>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/income-statement.json

Source: https://befui.vercel.app/r/income-statement.json (`files[0].content`).

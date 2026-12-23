# Report view (`report-view`)

> The frame the befui reports share: a toolbar with title, period and print button, a strip of headline numbers, sections of full-width tables, and a footer.

Group: Reports. See it work: https://befui.vercel.app/#/components/report-view

## When to use it

- Reports to read or print (from data to a full report). Others for this job: `invoice`, `income-statement`, `balance-sheet`, `sales-report`, `expense-report`.
- Reports list. Others for this job: `block:reports-table`.

## Add it

```bash
npx github:RandomKid24/befui add report-view
```

```tsx
import { ReportView, ReportSection, rv } from '@/components/ui/report-view';
```

The file lands in `src/components/ui/report-view.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### ReportView
The frame every befui report shares, laid out the way a report screen in an app looks: a toolbar with the title, period and a print button, a strip of headline numbers, then sections of tables that run edge to edge, and a footer line. Pass `actions` to replace the print button.

- `organization` (required): `string`
- `title` (required): `string`
- `period` (required): `string`. e.g. "1 to 31 October 2026"
- `number`: `string`. Report number or reference
- `generated`: `string`
- `className`: `string`
- `stats`: `ReportStat[]`
- `actions`: `React.ReactNode`
- `footer`: `React.ReactNode`
- `children` (required): `React.ReactNode`

### ReportSection
A titled block inside a ReportView. Its content is padded; pass `flush` for a table that should run edge to edge.

- `title` (required): `string`
- `aside`: `React.ReactNode`
- `flush`: `boolean`
- `children` (required): `React.ReactNode`

## Types

```ts
interface ReportStat {
  label: string;
  value: React.ReactNode;
  /** Small line under the value, e.g. "+4.2% vs September". */
  hint?: React.ReactNode;
  tone?: 'good' | 'warn' | 'bad';
}
```

## Example

```tsx
import { ReportSection, ReportView } from '@/components/ui/report-view';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export default function ReportViewDemo() {
  return (
    <ReportView
      organization="Kiran Foods Pvt Ltd"
      title="Orders by channel"
      period="October 2026"
      number="RPT-10"
      generated="2 Nov 2026"
      footer="3 channels"
      stats={[
        { label: 'Orders', value: '4,500', hint: '+6% vs September', tone: 'good' },
        { label: 'Returns', value: 82, tone: 'warn' },
        { label: 'Cancelled', value: 31 },
      ]}
    >
      <ReportSection flush title="By channel">
        <Table>
          <TableHeader><TableRow className="hover:bg-transparent"><TableHead className="h-8 px-5 text-[11px]">Channel</TableHead><TableHead className="h-8 px-5 text-end text-[11px]">Orders</TableHead></TableRow></TableHeader>
          <TableBody>
            {[['Website', '2,310'], ['Marketplace', '1,540'], ['Phone', '650']].map(([c, n]) => (
              <TableRow key={c}><TableCell className="px-5 py-2.5">{c}</TableCell><TableCell className="px-5 py-2.5 text-end tabular-nums">{n}</TableCell></TableRow>
            ))}
          </TableBody>
        </Table>
      </ReportSection>
    </ReportView>
  );
}
```

## Without React

- HTML and htmx: `<bef-report-view>`, `<bef-report-section>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/report-view.json

Source: https://befui.vercel.app/r/report-view.json (`files[0].content`).

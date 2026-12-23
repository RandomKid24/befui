# Invoice (`invoice`)

> Printable invoice with number, status, from and bill-to, line items, tax and total computed from the lines.

Group: Reports. See it work: https://befui.vercel.app/#/components/invoice

## When to use it

- Reports to read or print. Others for this job: `income-statement`, `balance-sheet`, `sales-report`, `expense-report`, `stock-report`.

## Add it

```bash
npx github:RandomKid24/befui add invoice
```

```tsx
import { Invoice } from '@/components/ui/invoice';
```

The file lands in `src/components/ui/invoice.tsx`. It comes with: [badge](https://befui.vercel.app/r/badge.md).

## Props

### Invoice
Printable invoice: header with number and status, from and bill-to blocks, line items, subtotal, tax and total. Totals come from `lines`; `taxRate` is 0.18 for 18%. Put buttons (Download, Pay) in `actions`.

- `number` (required): `string`
- `status`: `'paid' | 'unpaid' | 'overdue'`, default `'unpaid'`
- `issued` (required): `string`
- `due` (required): `string`
- `from` (required): `InvoiceParty`
- `to` (required): `InvoiceParty`
- `lines` (required): `InvoiceLine[]`
- `taxRate`: `number`, default `0`
- `currency`: `string`, default `'INR'`
- `locale`: `string`, default `'en-IN'`
- `notes`: `string`
- `actions`: `React.ReactNode`
- `className`: `string`

## Types

```ts
interface InvoiceParty {
  name: string;
  lines?: string[];
}

interface InvoiceLine {
  description: string;
  qty: number;
  price: number;
}
```

## Example

```tsx
import { Button } from '@/components/ui/button';
import { DownloadIcon } from '@/components/ui/icons';
import { Invoice } from '@/components/ui/invoice';

export default function InvoiceDemo() {
  return (
    <Invoice
      className="w-full max-w-2xl"
      number="INV-2026-0142"
      status="unpaid"
      issued="1 Oct 2026"
      due="15 Oct 2026"
      taxRate={0.18}
      from={{ name: 'Acme Industries Pvt Ltd', lines: ['12 MG Road, Pune 411001', 'GSTIN 27AAACA1234A1Z9'] }}
      to={{ name: 'Northwind Traders', lines: ['44 Park Street, Kolkata 700016', 'accounts@northwind.in'] }}
      lines={[
        { description: 'Business plan, 12 seats, October', qty: 12, price: 1299 },
        { description: 'Extra storage (100 GB)', qty: 2, price: 500 },
      ]}
      notes="Pay by bank transfer within 14 days. Late payments add 1.5% a month."
      actions={<Button size="sm" variant="outline"><DownloadIcon /> PDF</Button>}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-invoice>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/invoice.json

Source: https://befui.vercel.app/r/invoice.json (`files[0].content`).

# GST invoice entry (`invoice-entry`)

> Type a GST bill: the customer sets the state, the item fills in HSN code, rate and tax. It works out CGST and SGST or IGST, rounds the total, writes it in words and checks the GSTIN.

Group: Commerce. See it work: https://befui.vercel.app/components/invoice-entry

## When to use it

- Money and accounts (GST bill). Others for this job: `journal-entry`, `amount-words`, `entry-lines` (typing any list of lines), `print-sheet`, `block:property-desk`.

## Add it

```bash
npx github:RandomKid24/befui add invoice-entry
```

```tsx
import { GST_STATES, InvoiceEntry, checkGstin, lineTotal, gstTotals, invoiceProblem } from '@/components/ui/invoice-entry';
```

The file lands in `src/components/ui/invoice-entry.tsx`. It comes with: [amount-words](https://befui.vercel.app/r/amount-words.md), [button](https://befui.vercel.app/r/button.md), [entry-lines](https://befui.vercel.app/r/entry-lines.md), [format](https://befui.vercel.app/r/format.md), [icons](https://befui.vercel.app/r/icons.md), [input](https://befui.vercel.app/r/input.md), [select](https://befui.vercel.app/r/select.md).

## Props

### InvoiceEntry
Type a GST bill: pick a customer and the state follows from the GSTIN, pick an item and the HSN code, unit, rate and tax fill in. It works out CGST and SGST or IGST, rounds the total and writes it in words. `onSave` gets the bill without its empty lines.

- `state` (required): `string`. Your own state
- `items`: `readonly GstItem[]`, default `[]`
- `customers`: `readonly GstParty[]`, default `[]`
- `defaultValue`: `Partial<GstInvoice>`
- `onSave`: `(invoice: GstInvoice, totals: ReturnType<typeof gstTotals>) => void`
- `saveLabel`: `string`, default `'Save the bill'`
- `className`: `string`

## Types

```ts
interface GstItem { name: string; hsn: string; unit: string; rate: number; gst: number }

interface GstParty { name: string; gstin?: string; state: string }

interface GstInvoice { number: string; date: string; customer: GstParty; lines: GstLine[] }

interface GstLine { id: string; item: string; hsn: string; qty: number; unit: string; rate: number; off: number; gst: number }
```

## Functions

- `checkGstin(gstin: string)`: Whether a GSTIN is well formed and its last character, the check digit, is right; and the state it belongs to. It does not ask the GST portal.
- `lineTotal(l: Pick<GstLine, 'qty' | 'rate' | 'off'>)`
- `gstTotals(lines: readonly GstLine[], from: string, to: string)`: Tax for each rate: half CGST and half SGST inside your own state, IGST to any other. The total is rounded to a full rupee, and `round` is what that added.
- `invoiceProblem(v: GstInvoice)`: What still stops the bill from being saved, or nothing.

## Example

```tsx
import { InvoiceEntry } from '@/components/ui/invoice-entry';
import { toast } from '@/components/ui/toast';

const items = [
  { name: 'Office chair, black', hsn: '940130', unit: 'Nos', rate: 4200, gst: 18 },
  { name: 'Teak table, 6 seats', hsn: '940360', unit: 'Nos', rate: 28500, gst: 18 },
  { name: 'Cotton cushion', hsn: '940490', unit: 'Nos', rate: 340, gst: 5 },
  { name: 'Fitting at your place', hsn: '998732', unit: 'Job', rate: 1500, gst: 18 },
];
const customers = [
  { name: 'Harbour House', gstin: '27AAPFU0939F1ZV', state: 'Maharashtra' },
  { name: 'Orbit Labs', state: 'Karnataka' },
];

export default function InvoiceEntryDemo() {
  return (
    <InvoiceEntry
      state="Maharashtra" items={items} customers={customers}
      defaultValue={{
        number: 'INV-2841', date: '2026-12-24', customer: customers[0],
        lines: [{ id: 'a', item: 'Office chair, black', hsn: '940130', qty: 12, unit: 'Nos', rate: 4200, off: 10, gst: 18 }, { id: 'b', item: 'Cotton cushion', hsn: '940490', qty: 24, unit: 'Nos', rate: 340, off: 0, gst: 5 }],
      }}
      onSave={(bill, sum) => toast.success(`${bill.number} saved, ₹${sum.total.toLocaleString('en-IN')}`)}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-gst_states>`, `<bef-invoice-entry>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/invoice-entry.json

Source: https://befui.vercel.app/r/invoice-entry.json (`files[0].content`).

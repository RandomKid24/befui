# Print sheet (`print-sheet`)

> A sheet of paper on the screen (A4, A5, Letter or an 80 mm receipt) that prints without the page around it, with its header and footer on every page. printElement prints any other part of a page.

Group: Reports. See it work: https://befui.vercel.app/components/print-sheet

## When to use it

- Money and accounts. Others for this job: `block:property-desk`, `block:trading-desk`, `block:cash-ahead` (start here: the bank balance ahead, and which payment can wait), `invoice-entry` (GST bill), `journal-entry`.

## Add it

```bash
npx github:RandomKid24/befui add print-sheet
```

```tsx
import { PrintSheet, printElement } from '@/components/ui/print-sheet';
```

The file lands in `src/components/ui/print-sheet.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md).

## Props

### PrintSheet
A sheet of paper on the screen, at the size it prints. The header and the footer come back on every page, and rows are not cut in half. The button prints only the sheet. Use `printElement` to print something else, such as a report.

- `paper`: `'A4' | 'A5' | 'Letter' | 'receipt'`, default `'A4'`
- `margin`: `number`, default `14`
- `title` (required): `string`. The name of the PDF, and of the sheet for screen readers
- `header`: `React.ReactNode`
- `footer`: `React.ReactNode`
- `actions`: `React.ReactNode`. Beside the print button
- `children` (required): `React.ReactNode`
- `className`: `string`

## Types

```ts
type Paper = keyof typeof PAPER;
```

## Functions

- `printElement(el: HTMLElement, { paper = 'A4', margin = 14, title = document.title }: { paper?: Paper; /** In millimetres. */ margin?: number; /** The name of the PDF. */ title?: string } = {})`: Prints one part of the page and nothing else: no menu, no buttons, always the light colours. It opens the print window, where a PDF can be saved too. Anything with the class `print:hidden` is left out. It prints a copy, so what somebody typed into a field and what is drawn on a canvas do not come along.

## Example

```tsx
import { AmountWords } from '@/components/ui/amount-words';
import { formatCurrency } from '@/components/ui/format';
import { PrintSheet } from '@/components/ui/print-sheet';

const lines = [['Office chair, black', 12, 3780], ['Cotton cushion', 24, 340], ['Fitting at your place', 1, 1500]] as const;
const total = lines.reduce((a, [, qty, rate]) => a + qty * rate, 0);

/** A delivery note. Press Print: only the sheet goes to the printer, or into a PDF. */
export default function PrintSheetDemo() {
  return (
    <PrintSheet
      paper="A5" title="Delivery note DN-1180"
      header={<div className="flex justify-between gap-6"><div><p className="text-base font-semibold">Woodline Furniture</p><p className="text-muted-foreground">12 MG Road, Pune 411001</p></div><div className="text-end"><p className="font-medium">Delivery note</p><p className="text-muted-foreground">DN-1180, 24 Dec 2026</p></div></div>}
      footer={<div className="flex justify-between border-t pt-3"><span>Received in good order</span><span>Signature</span></div>}
    >
      <p className="text-muted-foreground">Deliver to</p>
      <p className="font-medium">Harbour House, Marine Drive, Mumbai</p>
      <table className="mt-5 w-full">
        <thead><tr className="border-b text-start text-xs text-muted-foreground"><th className="py-1.5 text-start font-normal">Item</th><th className="ps-4 text-end font-normal">Quantity</th><th className="ps-4 text-end font-normal">Amount</th></tr></thead>
        <tbody>{lines.map(([name, qty, rate]) => <tr key={name} className="border-b"><td className="py-2">{name}</td><td className="ps-4 text-end tabular-nums">{qty}</td><td className="ps-4 text-end tabular-nums">{formatCurrency(qty * rate)}</td></tr>)}</tbody>
      </table>
      <p className="mt-3 text-end font-semibold tabular-nums">{formatCurrency(total)}</p>
      <AmountWords value={total} className="mt-4" />
    </PrintSheet>
  );
}
```

## Without React

- HTML and htmx: `<bef-print-sheet>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/print-sheet.json

Source: https://befui.vercel.app/r/print-sheet.json (`files[0].content`).

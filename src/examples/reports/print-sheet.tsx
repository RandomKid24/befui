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

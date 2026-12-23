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

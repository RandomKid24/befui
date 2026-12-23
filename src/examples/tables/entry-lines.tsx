import * as React from 'react';
import { EntryLines, EntryNumber, EntryText } from '@/components/ui/entry-lines';
import { formatCurrency } from '@/components/ui/format';

const items = ['Teak plank, 6 ft', 'Drawer slides', 'Steel legs, set', 'Wood glue, 5 kg'];
const blank = () => ({ id: crypto.randomUUID(), item: '', qty: 1, rate: 0 });

/** A purchase order. Press Enter after the rate and a new line is ready. */
export default function EntryLinesDemo() {
  const [lines, setLines] = React.useState([{ id: 'a', item: 'Teak plank, 6 ft', qty: 40, rate: 1850 }, { id: 'b', item: 'Drawer slides', qty: 200, rate: 95 }]);
  return (
    <div className="w-full max-w-2xl">
      <EntryLines
        label="What to order" lines={lines} onLinesChange={setLines} blank={blank}
        columns={[
          { key: 'item', label: 'Item', width: 'minmax(8rem, 1fr)', cell: (l, set, field) => <EntryText {...field} value={l.item} options={items} onChange={(e) => set({ item: e.target.value })} /> },
          { key: 'qty', label: 'Quantity', width: '6rem', end: true, cell: (l, set, field) => <EntryNumber {...field} value={l.qty} onValueChange={(qty) => set({ qty })} /> },
          { key: 'rate', label: 'Rate', width: '6rem', end: true, cell: (l, set, field) => <EntryNumber {...field} value={l.rate} onValueChange={(rate) => set({ rate })} /> },
          { key: 'amount', label: 'Amount', width: '7rem', end: true, cell: (l) => <span className="block px-2 py-2 text-sm tabular-nums">{formatCurrency(l.qty * l.rate)}</span> },
        ]}
      />
      <p className="mt-3 text-end text-sm">Total <b className="ms-2 text-lg font-semibold tabular-nums">{formatCurrency(lines.reduce((a, l) => a + l.qty * l.rate, 0))}</b></p>
    </div>
  );
}

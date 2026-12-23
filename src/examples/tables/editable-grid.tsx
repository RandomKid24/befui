import * as React from 'react';
import { EditableGrid, type GridColumn, type GridRow } from '@/components/ui/editable-grid';

const COLUMNS: GridColumn[] = [
  { key: 'item', label: 'Item', width: 190, validate: (v) => (v === '' ? 'Give the item a name' : undefined) },
  { key: 'unit', label: 'Unit', options: ['Box', 'Kilo', 'Piece'], width: 100 },
  { key: 'qty', label: 'In stock', type: 'number', width: 110, validate: (v) => (Number(v) < 0 ? 'Stock cannot be below zero' : undefined) },
  { key: 'price', label: 'Price', type: 'number', width: 110, format: (v) => `₹${Number(v).toLocaleString('en-IN')}` },
];
const ROWS: GridRow[] = [
  { id: '1', item: 'Copper wire, 2.5 mm', unit: 'Kilo', qty: 140, price: 820 },
  { id: '2', item: 'Junction box', unit: 'Piece', qty: 65, price: 48 },
  { id: '3', item: 'Cable ties', unit: 'Box', qty: 'twelve', price: 310 },
  { id: '4', item: 'Circuit breaker, 16 A', unit: 'Piece', qty: 38, price: 265 },
  { id: '5', item: 'Conduit pipe', unit: 'Piece', qty: 210, price: 92 },
];

export default function EditableGridDemo() {
  const [rows, setRows] = React.useState(ROWS);
  const next = React.useRef(ROWS.length);
  return (
    <div className="grid w-full max-w-2xl gap-3">
      <EditableGrid label="Stock list" columns={COLUMNS} rows={rows} onRowsChange={setRows} newRow={() => ({ id: String(++next.current), item: '', unit: 'Piece', qty: 0, price: 0 })} />
      <p className="text-[13px] text-muted-foreground">Type to change a cell, drag or hold Shift to select more, and paste straight from Excel.</p>
    </div>
  );
}

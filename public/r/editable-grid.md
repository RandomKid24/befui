# Editable grid (`editable-grid`)

> A table you type into like a spreadsheet: arrow keys, range selection, copy and paste with Excel, undo, lists in cells, and checks that mark a bad value without losing it.

Group: Tables. See it work: https://befui.vercel.app/#/components/editable-grid

## When to use it

- Show rows of data (type into cells like a spreadsheet). Others for this job: `tree-table` (rows with child rows), `resizable-table` (drag the column widths), `sparkline-table` (a trend line in each row), `pivot-table` (cross-tab with totals), `cohort-table` (retention by signup month).

## Add it

```bash
npx github:RandomKid24/befui add editable-grid
```

```tsx
import { EditableGrid, parseTsv } from '@/components/ui/editable-grid';
```

The file lands in `src/components/ui/editable-grid.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### EditableGrid
A table you type into like a spreadsheet: arrows move, typing or Enter edits, Shift extends the selection, and copy, paste and undo work with Excel and Google Sheets. Bad values stay in place with a message, so a paste never silently drops data. The strip below sums what is selected.

- `columns` (required): `GridColumn[]`
- `rows` (required): `GridRow[]`
- `onRowsChange` (required): `(rows: GridRow[]) => void`
- `newRow`: `() => GridRow`. Makes a blank row. With it, "Add row" appears and a paste may run past the last row
- `label` (required): `string`. What the table holds, for screen readers
- `height`: `number`. Scrolls inside this height, with the header pinned
- `className`: `string`

## Types

```ts
interface GridColumn {
  key: string;
  label: string;
  /** `number` aligns to the end, accepts "1,200" and refuses text. `options` turns the cell into a list. */
  type?: 'text' | 'number';
  options?: string[];
  width?: number;
  readOnly?: boolean;
  format?: (v: GridValue) => string;
  /** Return a message when the value is not allowed. The value is kept and marked, so nothing typed is lost. */
  validate?: (v: GridValue, row: GridRow) => string | undefined;
}

type GridValue = string | number;

type GridRow = { id: string } & Record<string, GridValue>;
```

## Functions

- `parseTsv(text: string): string[][]`: Copied spreadsheet cells to rows of text. Quoted cells may hold tabs, line breaks and doubled quotes.

## Example

```tsx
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
```

## Without React

- HTML and htmx: `<bef-editable-grid>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/editable-grid.json
- Flutter: `BefGridColumn`, `BefEditableGrid`, added with `npx github:RandomKid24/befui add editable-grid --flutter`

Source: https://befui.vercel.app/r/editable-grid.json (`files[0].content`).

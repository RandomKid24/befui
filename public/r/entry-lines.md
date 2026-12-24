# Entry lines (`entry-lines`)

> Lines you type fast, for a bill, a purchase order or a journal: Enter goes to the next field, and after the last one it adds a line. Each line becomes a small form on a phone.

Group: Tables. See it work: https://befui.vercel.app/components/entry-lines

## When to use it

- Money and accounts (typing any list of lines). Others for this job: `print-sheet`, `block:property-desk`, `block:trading-desk`, `block:cash-ahead` (start here: the bank balance ahead, and which payment can wait), `invoice-entry` (GST bill).

## Add it

```bash
npx github:RandomKid24/befui add entry-lines
```

```tsx
import { EntryText, EntryNumber, EntryLines, entryCell } from '@/components/ui/entry-lines';
```

The file lands in `src/components/ui/entry-lines.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md).

## Props

### EntryText
A text field for one cell. With `options` the browser suggests from a list.

- `options`: `readonly string[]`

Also takes <input> attributes.

### EntryNumber
A number field for one cell. Shows 3,85,000 and takes it back with or without the commas. Empty for 0, with a grey 0 in its place.

- `value` (required): `number`
- `onValueChange` (required): `(n: number) => void`
- `max`: `number`
- `locale`: `string`, default `'en-IN'`

Also takes <input> attributes without value, max.

### EntryLines
Lines you type fast, for a bill, a purchase order or a journal: Enter goes to the next field, and after the last one it adds a line. On a narrow screen each line becomes a small form. You keep the lines; each needs an `id`.

- `lines` (required): `T[]`
- `onLinesChange` (required): `(lines: T[]) => void`
- `columns` (required): `EntryColumn<T>[]`
- `blank` (required): `() => T`. Makes a new, empty line
- `label` (required): `string`. What the lines are, for screen readers
- `addLabel`: `string`, default `'Add a line'`
- `least`: `number`, default `1`. Lines that always stay
- `className`: `string`

## Types

```ts
interface EntryColumn<T> {
  key: string; label: string;
  /** A CSS grid width, such as '6rem' or 'minmax(10rem, 2fr)'. */
  width?: string;
  end?: boolean;
  /** Takes the whole width of the small form on a phone. The first column always does. */
  wide?: boolean;
  /** Worked out, not typed: the cell gets a quiet background. */
  fixed?: boolean;
  /** Stands under the column in a last row, such as a total. */
  foot?: React.ReactNode;
  /** Draw the field. Spread `field` on it, so it has a name for screen readers. */
  cell: (line: T, set: (patch: Partial<T>) => void, field: { 'aria-label': string }) => React.ReactNode;
}
```

## Example

```tsx
import * as React from 'react';
import { EntryLines, EntryNumber, EntryText } from '@/components/ui/entry-lines';
import { formatCurrency } from '@/components/ui/format';

const items = ['Teak plank, 6 ft', 'Drawer slides', 'Steel legs, set', 'Wood glue, 5 kg'];
const blank = () => ({ id: crypto.randomUUID(), item: '', qty: 1, rate: 0 });

/** A purchase order. Press Enter after the rate and a new line is ready. */
export default function EntryLinesDemo() {
  const [lines, setLines] = React.useState([{ id: 'a', item: 'Teak plank, 6 ft', qty: 40, rate: 1850 }, { id: 'b', item: 'Drawer slides', qty: 200, rate: 95 }, { id: 'c', item: 'Steel legs, set', qty: 12, rate: 2400 }]);
  return (
    <EntryLines
      label="What to order" lines={lines} onLinesChange={setLines} blank={blank}
      columns={[
        { key: 'item', label: 'Item', width: 'minmax(8rem, 1fr)', foot: 'Total', cell: (l, set, field) => <EntryText {...field} value={l.item} options={items} placeholder="Choose an item" onChange={(e) => set({ item: e.target.value })} /> },
        { key: 'qty', label: 'Quantity', width: '7rem', end: true, cell: (l, set, field) => <EntryNumber {...field} value={l.qty} onValueChange={(qty) => set({ qty })} /> },
        { key: 'rate', label: 'Rate', width: '8rem', end: true, cell: (l, set, field) => <EntryNumber {...field} value={l.rate} onValueChange={(rate) => set({ rate })} /> },
        { key: 'amount', label: 'Amount', width: '9rem', end: true, fixed: true, foot: formatCurrency(lines.reduce((a, l) => a + l.qty * l.rate, 0)), cell: (l) => <span className="block py-2 text-sm tabular-nums @2xl/lines:px-2.5">{formatCurrency(l.qty * l.rate)}</span> },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-entry-text>`, `<bef-entry-number>`, `<bef-entry-lines>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/entry-lines.json

Source: https://befui.vercel.app/r/entry-lines.json (`files[0].content`).

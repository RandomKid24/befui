# Stock count (`stock-count`)

> Count the shelf against the books, by typing or by scanning. Where they differ it asks why, shows what the difference is worth and gives you only the changes.

Group: Tables. See it work: https://befui.vercel.app/components/stock-count

## When to use it

- Stock, orders, delivery. Others for this job: `barcode-scan`, `stock-report`, `order-tracker`, `order-pipeline-table`, `block:office-desk` (start here: which order waits for which item).

## Add it

```bash
npx github:RandomKid24/befui add stock-count
```

```tsx
import { StockCount, stockChanges } from '@/components/ui/stock-count';
```

The file lands in `src/components/ui/stock-count.tsx`. It comes with: [barcode-scan](https://befui.vercel.app/r/barcode-scan.md), [button](https://befui.vercel.app/r/button.md), [format](https://befui.vercel.app/r/format.md), [icons](https://befui.vercel.app/r/icons.md).

## Props

### StockCount
Count the shelf against the books. Type a count or scan the items one by one; where they differ it asks for a reason and shows what the difference is worth. `onSave` gets only the items that changed.

- `items` (required): `readonly CountItem[]`
- `defaultCounted`: `Record<string, Counted>`, default `{}`
- `reasons`: `readonly string[]`, default `REASONS`
- `scan`: `boolean`, default `true`
- `onSave`: `(changes: StockChange[]) => void`
- `className`: `string`

## Types

```ts
interface CountItem { id: string; name: string; code?: string; place?: string; unit?: string; system: number; cost: number }

interface Counted { count: number; reason?: string }

interface StockChange { id: string; count: number; by: number; value: number; reason: string }
```

## Functions

- `stockChanges(items: readonly CountItem[], counted: Readonly<Record<string, Counted>>)`: The changes a count leads to, and the first item that is off without a reason. Items nobody counted are left alone.

## Example

```tsx
import { StockCount } from '@/components/ui/stock-count';
import { toast } from '@/components/ui/toast';

const items = [
  { id: 'ITM-40', name: 'Office chair, black', code: '8901234567894', place: 'Rack A1', system: 34, cost: 2900 },
  { id: 'ITM-41', name: 'Foam block, 4 in', code: '8901234500024', place: 'Rack A3', system: 28, cost: 640 },
  { id: 'ITM-42', name: 'Drawer slides', code: '8901234500017', place: 'Rack B1', system: 410, cost: 95 },
  { id: 'ITM-43', name: 'Teak plank, 6 ft', code: '8901234500031', place: 'Yard', system: 90, cost: 1850 },
  { id: 'ITM-44', name: 'Wood glue, 5 kg', code: '8901234500048', place: 'Rack C2', system: 22, cost: 780 },
];

export default function StockCountDemo() {
  return <StockCount items={items} defaultCounted={{ 'ITM-40': { count: 34 }, 'ITM-41': { count: 25, reason: 'Damaged' } }} onSave={(changes) => toast.success(`${changes.length} items changed`)} />;
}
```

## Without React

- HTML and htmx: `<bef-stock-count>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/stock-count.json

Source: https://befui.vercel.app/r/stock-count.json (`files[0].content`).

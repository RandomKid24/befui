# Resizable table (`resizable-table`)

> Table whose columns resize by dragging the header edge or with the arrow keys. Scrolls sideways when wider than the card.

Group: Tables. See it work: https://befui.vercel.app/#/components/resizable-table

## When to use it

- Show rows of data (drag the column widths). Others for this job: `sparkline-table` (a trend line in each row), `pivot-table` (cross-tab with totals), `cohort-table` (retention by signup month), `permission-matrix` (roles by permissions), `order-pipeline-table` (orders and their stage).

## Add it

```bash
npx github:RandomKid24/befui add resizable-table
```

```tsx
import { ResizableTable } from '@/components/ui/resizable-table';
```

The file lands in `src/components/ui/resizable-table.tsx`.

## Props

### ResizableTable
Table whose columns you can resize by dragging the edge of a header (or focusing the edge and using the arrow keys). Widths are in pixels, never go below 60, and the table scrolls sideways when the columns add up wider than the card.

- `columns` (required): `ResizableColumn<T>[]`
- `rows` (required): `T[]`
- `className`: `string`

## Types

```ts
interface ResizableColumn<T> {
  key: keyof T & string;
  header: string;
  /** Starting width in pixels. Default 160. */
  width?: number;
  align?: 'left' | 'right';
}
```

## Example

```tsx
import { ResizableTable } from '@/components/ui/resizable-table';

export default function ResizableTableDemo() {
  return (
    <ResizableTable
      className="w-[38rem] max-w-full"
      columns={[{ key: 'name', header: 'Employee', width: 180 }, { key: 'role', header: 'Role', width: 160 }, { key: 'city', header: 'City', width: 130 }, { key: 'salary', header: 'CTC', width: 110, align: 'right' }]}
      rows={[
        { name: 'Aarav Mehta', role: 'Senior Engineer', city: 'Bengaluru', salary: '₹32.0L' },
        { name: 'Diya Nair', role: 'Product Designer', city: 'Mumbai', salary: '₹24.5L' },
        { name: 'Kabir Rao', role: 'Engineering Manager', city: 'Hyderabad', salary: '₹48.0L' },
        { name: 'Meera Iyer', role: 'People Partner', city: 'Pune', salary: '₹19.0L' },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-resizable-table>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/resizable-table.json

Source: https://befui.vercel.app/r/resizable-table.json (`files[0].content`).

# Virtual list (`virtual-list`)

> Windowed list that renders only the visible rows. 100,000 items stay smooth.

Group: Tables. See it work: https://befui.vercel.app/#/components/virtual-list

## When to use it

- Show rows of data (thousands of rows). Others for this job: `sortable-list` (reorder by dragging), `data-table` (sort, search, pages, row selection, column menu), `table` (plain parts for a static table), `editable-grid` (type into cells like a spreadsheet), `tree-table` (rows with child rows).

## Add it

```bash
npx github:RandomKid24/befui add virtual-list
```

```tsx
import { VirtualList } from '@/components/ui/virtual-list';
```

The file lands in `src/components/ui/virtual-list.tsx`.

## Props

### VirtualList
Renders only the rows in view, so 100,000 items scroll as smoothly as 100. Rows must share one fixed `rowHeight`.

- `items` (required): `T[]`
- `rowHeight` (required): `number`
- `height`: `number`, default `360`
- `overscan`: `number`, default `6`. Extra rows drawn above and below the view, so fast scrolling does not flash blank
- `renderRow` (required): `(item: T, index: number) => React.ReactNode`
- `getKey`: `(item: T, index: number) => React.Key`
- `className`: `string`

Also takes <div> attributes without children.

## Example

```tsx
import * as React from 'react';
import { VirtualList } from '@/components/ui/virtual-list';

const rows = Array.from({ length: 100_000 }, (_, i) => ({ id: i + 1, name: `Employee ${i + 1}`, dept: ['Design', 'Sales', 'Finance', 'Ops'][i % 4]! }));

export default function VirtualListDemo() {
  return (
    <div className="w-full max-w-lg">
      <p className="mb-2 text-xs text-muted-foreground">100,000 rows, about 20 in the DOM at a time.</p>
      <VirtualList
        items={rows}
        rowHeight={44}
        aria-label="Employees"
        getKey={(r) => r.id}
        renderRow={(r) => (
          <div className="flex h-full items-center justify-between border-b px-4 text-sm">
            <span><span className="me-3 tabular-nums text-muted-foreground">#{r.id}</span>{r.name}</span>
            <span className="text-muted-foreground">{r.dept}</span>
          </div>
        )}
      />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-virtual-list>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/virtual-list.json

Source: https://befui.vercel.app/r/virtual-list.json (`files[0].content`).

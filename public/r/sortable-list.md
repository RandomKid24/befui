# Sortable list (`sortable-list`)

> Reorder rows by dragging with a mouse or finger, or with the arrow keys on the grip. Rows slide into place. No drag library.

Group: Tables. See it work: https://befui.vercel.app/#/components/sortable-list

## When to use it

- Show rows of data (reorder by dragging). Others for this job: `data-table` (sort, search, pages, row selection, column menu), `table` (plain parts for a static table), `editable-grid` (type into cells like a spreadsheet), `tree-table` (rows with child rows), `resizable-table` (drag the column widths).

## Add it

```bash
npx github:RandomKid24/befui add sortable-list
```

```tsx
import { SortableList } from '@/components/ui/sortable-list';
```

The file lands in `src/components/ui/sortable-list.tsx`. It comes with: [motion-hooks](https://befui.vercel.app/r/motion-hooks.md).

## Props

### SortableList
Vertical list you reorder by dragging a row, or by focusing its grip and pressing the up and down arrows. Controlled: `items` in, `onChange` gets the new order. Items need a unique `id`. Dragging works with a mouse or a finger (touch drags at once from the grip): the row lifts, a space opens and the others slide aside.

- `items` (required): `T[]`
- `onChange` (required): `(next: T[]) => void`
- `renderItem` (required): `(item: T, index: number) => React.ReactNode`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { Badge } from '@/components/ui/badge';
import { SortableList } from '@/components/ui/sortable-list';

interface Step { id: string; title: string; owner: string; tag: string }

export default function SortableListDemo() {
  const [steps, setSteps] = React.useState<Step[]>([
    { id: 'a', title: 'Collect documents', owner: 'Isha Nair', tag: 'HR' },
    { id: 'b', title: 'Create email and accounts', owner: 'Rohan Das', tag: 'IT' },
    { id: 'c', title: 'Assign a buddy', owner: 'Aarav Mehta', tag: 'Team' },
    { id: 'd', title: 'Schedule day-one orientation', owner: 'Meera Iyer', tag: 'HR' },
    { id: 'e', title: 'Order laptop', owner: 'Vikram Joshi', tag: 'IT' },
  ]);
  return (
    <div className="grid w-full max-w-md gap-2">
      <SortableList items={steps} onChange={setSteps} renderItem={(s, i) => (
        <div className="flex items-center gap-2">
          <span className="w-4 text-xs tabular-nums text-muted-foreground">{i + 1}</span>
          <div className="min-w-0 flex-1"><p className="truncate font-medium">{s.title}</p><p className="text-xs text-muted-foreground">{s.owner}</p></div>
          <Badge>{s.tag}</Badge>
        </div>
      )} />
      <p className="px-1 text-xs text-muted-foreground">Drag a row, or Tab to a grip and press the up and down arrows.</p>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-sortable-list>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/sortable-list.json
- Flutter: `BefSortableList`, added with `npx github:RandomKid24/befui add sortable-list --flutter`

Source: https://befui.vercel.app/r/sortable-list.json (`files[0].content`).

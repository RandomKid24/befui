# Tree view (`tree-view`)

> Nested expandable list with animated open and close.

Group: Navigation. See it work: https://befui.vercel.app/#/components/tree-view

## When to use it

- Parents and children (plain nested list). Others for this job: `file-tree` (folders and files), `json-tree`, `hierarchy` (departments, places, accounts: totals add up, drag to move, tick boxes), `tree-select` (pick from a tree in a form), `cascader` (country, state, city).

## Add it

```bash
npx github:RandomKid24/befui add tree-view
```

```tsx
import { TreeView } from '@/components/ui/tree-view';
```

The file lands in `src/components/ui/tree-view.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### TreeView
Nested expandable list for files, org charts and categories.

- `nodes` (required): `TreeNode[]`
- `selected`: `string`
- `onSelect`: `(n: TreeNode) => void`
- `className`: `string`

## Types

```ts
interface TreeNode {
  id: string;
  label: string;
  children?: TreeNode[];
}
```

## Example

```tsx
import * as React from 'react';
import { TreeView } from '@/components/ui/tree-view';

const nodes = [
  { id: 'co', label: 'Acme Inc', children: [
    { id: 'eng', label: 'Engineering', children: [{ id: 'a', label: 'Aarav Mehta' }, { id: 'b', label: 'Isha Rao' }] },
    { id: 'des', label: 'Design', children: [{ id: 'c', label: 'Kabir Shah' }] },
    { id: 'ceo', label: 'Leadership' },
  ] },
];

export default function TreeViewDemo() {
  const [sel, setSel] = React.useState('a');
  return <TreeView className="w-64 rounded-lg border p-2" nodes={nodes} selected={sel} onSelect={(n) => setSel(n.id)} />;
}
```

## Without React

- HTML and htmx: `<bef-tree-view>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/tree-view.json
- Flutter: `BefTreeNode`, `BefTreeView`, added with `npx github:RandomKid24/befui add tree-view --flutter`

Source: https://befui.vercel.app/r/tree-view.json (`files[0].content`).

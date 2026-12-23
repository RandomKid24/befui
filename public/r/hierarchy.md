# Hierarchy (`hierarchy`)

> Vertical tree for any parent and child data: departments and sub-departments, locations, categories, accounts. Joining lines, the way to the selected item lit up, numbers that add up the tree, drag to move, tick boxes, search, row actions and full keyboard control.

Group: Planning. See it work: https://befui.vercel.app/#/components/hierarchy

## When to use it

- Parents and children (departments, places, accounts: totals add up, drag to move, tick boxes). Others for this job: `tree-select` (pick from a tree in a form), `cascader` (country, state, city), `org-chart` (who reports to whom), `tree-view` (plain nested list), `file-tree` (folders and files).

## Add it

```bash
npx github:RandomKid24/befui add hierarchy
```

```tsx
import { Hierarchy, moveNode } from '@/components/ui/hierarchy';
```

The file lands in `src/components/ui/hierarchy.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md), [input](https://befui.vercel.app/r/input.md), [motion-hooks](https://befui.vercel.app/r/motion-hooks.md).

## Props

### Hierarchy
Any parent and child data as a vertical tree: departments, locations, categories, accounts, parts. Lines join each child to its parent, and the way from the top to the selected item is drawn in the accent colour. Numbers add up the tree. Up and Down walk the rows, Right opens, Left closes or goes to the parent, `*` opens every sibling, letters jump. With `onMove` a row can be dragged under another parent; Alt and the arrows do the same.

- `nodes` (required): `HierarchyNode[]`
- `selected`: `string`
- `onSelect`: `(node: HierarchyNode, path: HierarchyNode[]) => void`. Called with the node and its path from the top, the node itself last
- `defaultExpanded`: `'all' | number | string[]`, default `1`. `'all'`, how many levels start open, or the ids that start open. The way to `selected` is always open
- `searchable`: `boolean`, default `false`. Shows a search box with an expand and collapse all button
- `searchPlaceholder`: `string`, default `'Search'`
- `valueLabel`: `string`. What `value` counts, for tooltips and screen readers: "people"
- `formatValue`: `(value: number) => string`, default `(v) => v.toLocaleString()`
- `actions`: `(node: HierarchyNode) => React.ReactNode`. Buttons for a row, shown on hover, on keyboard focus, and on the selected row on touch screens
- `onMove`: `(move: HierarchyMove, nodes: HierarchyNode[]) => void`. Makes rows draggable (or Alt and the arrow keys). Gets the move and the tree with it applied: `(_, next) => setNodes(next)`. Ignore a call to refuse it
- `checked`: `string[]`. Ids that are ticked. Gives every row a tick box; a ticked parent stands for everything under it
- `onCheck`: `(checked: string[]) => void`. Gets every ticked id, parents included once all of their children are
- `aria-label`: `string`, default `'Hierarchy'`
- `className`: `string`

## Types

```ts
interface HierarchyNode {
  id: string;
  label: string;
  /** Quiet second line: who leads it, a code, a place. */
  description?: string;
  /** Icon or avatar before the label. */
  icon?: React.ReactNode;
  /** This node's own number (people, money, stock). A parent shows its own plus everything under it. */
  value?: number;
  /** Badge or status at the end of the row. */
  meta?: React.ReactNode;
  children?: HierarchyNode[];
}

interface HierarchyMove {
  id: string;
  parent?: string;
  index: number;
}
```

## Functions

- `moveNode(nodes: HierarchyNode[], { id, parent, index }: HierarchyMove): HierarchyNode[]`: The tree with one node moved. Gives the same tree back for a move into itself.

## Example

```tsx
import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Hierarchy, type HierarchyNode } from '@/components/ui/hierarchy';
import { BriefcaseIcon, BuildingIcon, LayersIcon, PlusIcon, UsersIcon, WalletIcon } from '@/components/ui/icons';

const company: HierarchyNode[] = [
  { id: 'co', label: 'Northwind Retail', description: 'Meera Iyer, CEO', icon: <BuildingIcon />, value: 3, children: [
    { id: 'eng', label: 'Engineering', description: 'Aarav Mehta', icon: <LayersIcon />, value: 2, children: [
      { id: 'platform', label: 'Platform', description: 'Rohan Das', value: 4, children: [
        { id: 'infra', label: 'Infrastructure', value: 6 },
        { id: 'security', label: 'Security', value: 3 },
      ] },
      { id: 'mobile', label: 'Mobile apps', description: 'Diya Rao', value: 9 },
      { id: 'qa', label: 'Quality', value: 5 },
    ] },
    { id: 'ops', label: 'Operations', description: 'Kabir Shah', icon: <BriefcaseIcon />, value: 4, children: [
      { id: 'warehouse', label: 'Warehouse', value: 22 },
      { id: 'support', label: 'Customer support', value: 14 },
    ] },
    { id: 'people', label: 'People', description: 'Isha Nair', icon: <UsersIcon />, value: 6 },
    { id: 'finance', label: 'Finance', description: 'Nikhil Patil', icon: <WalletIcon />, value: 7 },
  ] },
];

const addUnder = (nodes: HierarchyNode[], id: string, child: HierarchyNode): HierarchyNode[] =>
  nodes.map((n) => (n.id === id ? { ...n, children: [...(n.children ?? []), child] } : { ...n, children: n.children && addUnder(n.children, id, child) }));

export default function HierarchyDemo() {
  const [nodes, setNodes] = React.useState(company);
  const [selected, setSelected] = React.useState('security');
  const add = (parent: HierarchyNode) => {
    const id = `${parent.id}-${(parent.children?.length ?? 0) + 1}`;
    setNodes((all) => addUnder(all, parent.id, { id, label: 'New sub-department', value: 0 }));
    setSelected(id);
  };
  return (
    <Hierarchy
      className="w-[26rem] max-w-full"
      aria-label="Departments"
      nodes={nodes}
      selected={selected}
      onSelect={(n) => setSelected(n.id)}
      onMove={(to, next) => { if (to.parent) setNodes(next); }}
      defaultExpanded={2}
      searchable
      searchPlaceholder="Search departments"
      valueLabel="people"
      actions={(n) => <Button size="icon-sm" variant="ghost" className="size-7" aria-label={`Add a sub-department to ${n.label}`} onClick={() => add(n)}><PlusIcon className="size-3.5" /></Button>}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-hierarchy>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/hierarchy.json
- Flutter: `BefHierarchyNode`, `BefHierarchy`, added with `npx github:RandomKid24/befui add hierarchy --flutter`

Source: https://befui.vercel.app/r/hierarchy.json (`files[0].content`).

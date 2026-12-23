# Tree select (`tree-select`)

> Form field that picks from a tree: one department, or many with tick boxes where a parent ticks everything under it. With search and form support.

Group: Inputs. See it work: https://befui.vercel.app/#/components/tree-select

## When to use it

- Parents and children (pick from a tree in a form). Others for this job: `cascader` (country, state, city), `org-chart` (who reports to whom), `tree-view` (plain nested list), `file-tree` (folders and files), `json-tree`.

## Add it

```bash
npx github:RandomKid24/befui add tree-select
```

```tsx
import { TreeSelect } from '@/components/ui/tree-select';
```

The file lands in `src/components/ui/tree-select.tsx`. It comes with: [hierarchy](https://befui.vercel.app/r/hierarchy.md), [icons](https://befui.vercel.app/r/icons.md), [popover](https://befui.vercel.app/r/popover.md).

## Props

### TreeSelect
A form field that picks from a tree: a department, a location, a category. One, or many with tick boxes.

- `nodes` (required): `HierarchyNode[]`
- `value` (required): `string[]`. Picked ids. Without `multiple` it holds one id at most
- `onChange` (required): `(value: string[]) => void`
- `multiple`: `boolean`, default `false`. Tick boxes: ticking a parent ticks everything under it
- `placeholder`: `string`, default `'Select'`
- `searchPlaceholder`: `string`, default `'Search'`
- `openLevels`: `number`, default `1`. How many levels are open when the list opens
- `name`: `string`. Sends the ids with the form around it
- `id`: `string`
- `disabled`: `boolean`
- `aria-label`: `string`
- `aria-invalid`: `boolean`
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
```

## Example

```tsx
import * as React from 'react';
import type { HierarchyNode } from '@/components/ui/hierarchy';
import { Label } from '@/components/ui/label';
import { TreeSelect } from '@/components/ui/tree-select';

const departments: HierarchyNode[] = [
  { id: 'eng', label: 'Engineering', children: [
    { id: 'platform', label: 'Platform', children: [{ id: 'infra', label: 'Infrastructure' }, { id: 'security', label: 'Security' }] },
    { id: 'mobile', label: 'Mobile apps' },
    { id: 'qa', label: 'Quality' },
  ] },
  { id: 'ops', label: 'Operations', children: [{ id: 'warehouse', label: 'Warehouse' }, { id: 'support', label: 'Customer support' }] },
  { id: 'people', label: 'People' },
  { id: 'finance', label: 'Finance', children: [{ id: 'payroll', label: 'Payroll' }, { id: 'tax', label: 'Tax' }] },
];

export default function TreeSelectDemo() {
  const [one, setOne] = React.useState(['security']);
  const [many, setMany] = React.useState(['ops', 'warehouse', 'support', 'mobile']);
  return (
    <div className="grid w-80 max-w-full gap-5">
      <div className="grid gap-1.5">
        <Label htmlFor="tree-one">Department</Label>
        <TreeSelect id="tree-one" className="w-full" nodes={departments} value={one} onChange={setOne} placeholder="Choose a department" searchPlaceholder="Search departments" />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="tree-many">Who can see this policy</Label>
        <TreeSelect id="tree-many" className="w-full" multiple nodes={departments} value={many} onChange={setMany} placeholder="Choose departments" searchPlaceholder="Search departments" />
      </div>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-tree-select>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/tree-select.json
- Flutter: `BefTreeSelect`, added with `npx github:RandomKid24/befui add tree-select --flutter`

Source: https://befui.vercel.app/r/tree-select.json (`files[0].content`).

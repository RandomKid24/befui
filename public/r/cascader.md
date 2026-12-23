# Cascader (`cascader`)

> A select with a column per level for nested choices like country, state, city. Keyboard friendly; gives the full path.

Group: Inputs. See it work: https://befui.vercel.app/#/components/cascader

## When to use it

- Parents and children (country, state, city). Others for this job: `org-chart` (who reports to whom), `tree-view` (plain nested list), `file-tree` (folders and files), `json-tree`, `hierarchy` (departments, places, accounts: totals add up, drag to move, tick boxes).

## Add it

```bash
npx github:RandomKid24/befui add cascader
```

```tsx
import { Cascader } from '@/components/ui/cascader';
```

The file lands in `src/components/ui/cascader.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md), [popover](https://befui.vercel.app/r/popover.md).

## Props

### Cascader
A select with columns for nested choices: country, state, city. Picking an item with children opens the next column; picking a leaf sets `value` (the full path of values) and closes. Arrow keys move inside a column, right/left change column.

- `options` (required): `CascaderOption[]`
- `value`: `string[]`
- `onChange`: `(path: string[], labels: string[]) => void`
- `placeholder`: `string`, default `'Select'`
- `separator`: `string`, default `' / '`
- `className`: `string`

## Types

```ts
interface CascaderOption {
  value: string;
  label: string;
  children?: CascaderOption[];
  disabled?: boolean;
}
```

## Example

```tsx
import * as React from 'react';
import { Cascader, type CascaderOption } from '@/components/ui/cascader';

const places: CascaderOption[] = [
  { value: 'in', label: 'India', children: [
    { value: 'mh', label: 'Maharashtra', children: [{ value: 'mum', label: 'Mumbai' }, { value: 'pun', label: 'Pune' }, { value: 'nag', label: 'Nagpur' }] },
    { value: 'ka', label: 'Karnataka', children: [{ value: 'blr', label: 'Bengaluru' }, { value: 'mys', label: 'Mysuru' }] },
    { value: 'dl', label: 'Delhi', children: [{ value: 'ndl', label: 'New Delhi' }] },
  ] },
  { value: 'us', label: 'United States', children: [
    { value: 'ca', label: 'California', children: [{ value: 'sf', label: 'San Francisco' }, { value: 'la', label: 'Los Angeles' }] },
    { value: 'ny', label: 'New York', children: [{ value: 'nyc', label: 'New York City' }] },
  ] },
  { value: 'sg', label: 'Singapore' },
];

export default function CascaderDemo() {
  const [path, setPath] = React.useState<string[]>(['in', 'mh', 'pun']);
  return <Cascader options={places} value={path} onChange={setPath} placeholder="Country / state / city" />;
}
```

## Without React

- HTML and htmx: `<bef-cascader>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/cascader.json

Source: https://befui.vercel.app/r/cascader.json (`files[0].content`).

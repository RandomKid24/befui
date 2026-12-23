# Filter bar (`filter-bar`)

> Removable filter chips with an Add filter menu: pick a field, then a value.

Group: Tables. See it work: https://befui.vercel.app/#/components/filter-bar

## When to use it

- Search, filter, keep a view (chips you add and remove). Others for this job: `filter-builder` (field, operator and value rows), `histogram-range` (a range filter that shows what it hides), `search-bar` (live results and recent searches), `search-input`, `saved-views`.

## Add it

```bash
npx github:RandomKid24/befui add filter-bar
```

```tsx
import { FilterBar } from '@/components/ui/filter-bar';
```

The file lands in `src/components/ui/filter-bar.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md), [popover](https://befui.vercel.app/r/popover.md).

## Props

### FilterBar
Active filters as removable chips plus an "Add filter" menu (pick a field, then a value). You own the value: `{ status: 'Active' }`.

- `fields` (required): `FilterField[]`
- `value` (required): `FilterValue`
- `onChange` (required): `(v: FilterValue) => void`
- `className`: `string`

## Types

```ts
interface FilterField {
  key: string;
  label: string;
  options: string[];
}

type FilterValue = Record<string, string>;
```

## Example

```tsx
import * as React from 'react';
import { FilterBar, type FilterValue } from '@/components/ui/filter-bar';

export default function FilterBarDemo() {
  const [value, setValue] = React.useState<FilterValue>({ status: 'Active' });
  return (
    <FilterBar
      value={value}
      onChange={setValue}
      fields={[
        { key: 'status', label: 'Status', options: ['Active', 'On leave', 'Exited'] },
        { key: 'dept', label: 'Department', options: ['Engineering', 'Sales', 'People', 'Finance'] },
        { key: 'type', label: 'Type', options: ['Full-time', 'Contract', 'Intern'] },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-filter-bar>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/filter-bar.json

Source: https://befui.vercel.app/r/filter-bar.json (`files[0].content`).

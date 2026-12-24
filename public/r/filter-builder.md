# Filter builder (`filter-builder`)

> Field, operator and value rows that all must match, like the Notion or Linear filter, with a helper to filter an array.

Group: Inputs. See it work: https://befui.vercel.app/components/filter-builder

## When to use it

- Search, filter, keep a view (field, operator and value rows). Others for this job: `histogram-range` (a range filter that shows what it hides), `search-bar` (live results and recent searches), `search-input`, `saved-views`, `date-preset-select` (Last 7 days).

## Add it

```bash
npx github:RandomKid24/befui add filter-builder
```

```tsx
import { FilterBuilder, matchesFilters } from '@/components/ui/filter-builder';
```

The file lands in `src/components/ui/filter-builder.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md), [input](https://befui.vercel.app/r/input.md).

## Props

### FilterBuilder
"Field, operator, value" rows that all must match, the filter builder from Notion or Linear. Controlled: `rules` in, `onChange` out. Pair it with `matchesFilters(row, rules)` to filter an array. For `between`, type the range as `10-50`.

- `fields` (required): `FilterField[]`
- `rules` (required): `FilterRule[]`
- `onChange` (required): `(rules: FilterRule[]) => void`
- `className`: `string`

## Types

```ts
interface FilterField {
  key: string;
  label: string;
  type?: 'text' | 'number' | 'select';
  /** The choices, for `type: 'select'`. */
  options?: string[];
}

interface FilterRule {
  field: string;
  op: string;
  value: string;
}
```

## Functions

- `matchesFilters(row: Record<string, unknown>, rules: FilterRule[])`: True when `row` passes every rule. Use it to filter your data with the rules this component gives you.

## Example

```tsx
import * as React from 'react';
import { Avatar } from '@/components/ui/avatar';
import { FilterBuilder, matchesFilters, type FilterRule } from '@/components/ui/filter-builder';

const people = [
  { name: 'Aarav Mehta', team: 'Engineering', age: 31 }, { name: 'Diya Rao', team: 'Design', age: 27 }, { name: 'Kabir Shah', team: 'Sales', age: 35 },
  { name: 'Meera Iyer', team: 'People', age: 29 }, { name: 'Rohan Das', team: 'Engineering', age: 41 }, { name: 'Isha Nair', team: 'Sales', age: 26 },
];

export default function FilterBuilderDemo() {
  const [rules, setRules] = React.useState<FilterRule[]>([{ field: 'team', op: 'is', value: 'Engineering' }]);
  const rows = people.filter((p) => matchesFilters(p, rules));
  return (
    <div className="grid w-full max-w-2xl gap-4">
      <FilterBuilder
        rules={rules}
        onChange={setRules}
        fields={[{ key: 'name', label: 'Name' }, { key: 'team', label: 'Team', type: 'select', options: ['Engineering', 'Design', 'Sales', 'People'] }, { key: 'age', label: 'Age', type: 'number' }]}
      />
      <div className="overflow-hidden rounded-lg border bg-card text-sm">
        <p role="status" className="border-b bg-secondary/60 px-4 py-2.5 text-xs font-medium text-muted-foreground">{rows.length} of {people.length} people</p>
        <ul className="divide-y">{rows.map((r) => <li key={r.name} className="flex items-center gap-3 px-4 py-2.5"><Avatar name={r.name} /><span className="flex-1 font-medium">{r.name}</span><span className="w-28 text-muted-foreground">{r.team}</span><span className="tabular-nums text-muted-foreground">{r.age}</span></li>)}</ul>
        {!rows.length && <p className="px-4 py-6 text-center text-muted-foreground">Nobody matches. Remove a filter.</p>}
      </div>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-filter-builder>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/filter-builder.json

Source: https://befui.vercel.app/r/filter-builder.json (`files[0].content`).

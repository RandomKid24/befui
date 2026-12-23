# Search input (`search-input`)

> Search field with a clear button, Escape to clear and a slash shortcut to focus.

Group: Inputs. See it work: https://befui.vercel.app/components/search-input

## When to use it

- Search, filter, keep a view. Others for this job: `saved-views`, `date-preset-select` (Last 7 days), `command` (the Ctrl K palette), `filter-bar` (chips you add and remove), `filter-builder` (field, operator and value rows).

## Add it

```bash
npx github:RandomKid24/befui add search-input
```

```tsx
import { SearchInput } from '@/components/ui/search-input';
```

The file lands in `src/components/ui/search-input.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### SearchInput
Search field with a clear button and a shortcut hint. Press the shortcut key anywhere to focus it.

- `value` (required): `string`
- `onValueChange` (required): `(v: string) => void`
- `shortcut`: `string`, default `'/'`. Single key that focuses the field. Pass an empty string to turn it off
- `placeholder`: `string`, default `'Search'`
- `className`: `string`
- `aria-label`: `string`. The field's name for screen readers. The placeholder without one

## Example

```tsx
import * as React from 'react';
import { SearchInput } from '@/components/ui/search-input';

export default function SearchInputDemo() {
  const [v, setV] = React.useState('');
  return (
    <div className="grid gap-2">
      <SearchInput className="w-72" value={v} onValueChange={setV} placeholder="Search people" />
      <p className="text-xs text-muted-foreground">Press / to focus, Esc to clear.</p>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-search-input>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/search-input.json
- Flutter: `BefSearchInput`, added with `npx github:RandomKid24/befui add search-input --flutter`

Source: https://befui.vercel.app/r/search-input.json (`files[0].content`).

# Saved views (`saved-views`)

> Menu of saved table setups: pick one, save the current one under a name, delete.

Group: Tables. See it work: https://befui.vercel.app/#/components/saved-views

## When to use it

- Search, filter, keep a view. Others for this job: `date-preset-select` (Last 7 days), `command` (the Ctrl K palette), `filter-bar` (chips you add and remove), `filter-builder` (field, operator and value rows), `histogram-range` (a range filter that shows what it hides).

## Add it

```bash
npx github:RandomKid24/befui add saved-views
```

```tsx
import { SavedViews } from '@/components/ui/saved-views';
```

The file lands in `src/components/ui/saved-views.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md), [popover](https://befui.vercel.app/r/popover.md).

## Props

### SavedViews
Menu of saved filter and sort setups for a table. Pick one to apply it, save the current setup under a name, or remove a view. You store what a view means (filters, sort, columns); this only manages the list and the selection.

- `views` (required): `SavedView[]`
- `activeId`: `string`
- `onSelect` (required): `(id: string | undefined) => void`
- `onSave` (required): `(name: string) => void`
- `onDelete`: `(id: string) => void`
- `className`: `string`

## Types

```ts
interface SavedView { id: string; name: string }
```

## Example

```tsx
import * as React from 'react';
import { SavedViews, type SavedView } from '@/components/ui/saved-views';

export default function SavedViewsDemo() {
  const [views, setViews] = React.useState<SavedView[]>([{ id: 'v1', name: 'My open tasks' }, { id: 'v2', name: 'Overdue invoices' }, { id: 'v3', name: 'On leave this week' }]);
  const [active, setActive] = React.useState<string>();
  return (
    <SavedViews
      views={views}
      activeId={active}
      onSelect={setActive}
      onSave={(name) => { const id = `v${Date.now()}`; setViews([...views, { id, name }]); setActive(id); }}
      onDelete={(id) => { setViews(views.filter((v) => v.id !== id)); if (active === id) setActive(undefined); }}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-saved-views>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/saved-views.json

Source: https://befui.vercel.app/r/saved-views.json (`files[0].content`).

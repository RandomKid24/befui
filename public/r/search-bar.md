# Search bar (`search-bar`)

> Search field with live results, highlighted matches, recent searches and full keyboard control.

Group: Inputs. See it work: https://befui.vercel.app/#/components/search-bar

## When to use it

- Search, filter, keep a view (live results and recent searches). Others for this job: `search-input`, `saved-views`, `date-preset-select` (Last 7 days), `command` (the Ctrl K palette), `filter-bar` (chips you add and remove).

## Add it

```bash
npx github:RandomKid24/befui add search-bar
```

```tsx
import { SearchBar } from '@/components/ui/search-bar';
```

The file lands in `src/components/ui/search-bar.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### SearchBar
Search field with a live results list. Arrow keys move, Enter picks, Escape closes. With an empty query it shows `recent`.

- `items` (required): `SearchItem[]`
- `recent`: `SearchItem[]`, default `[]`
- `onSelect`: `(item: SearchItem) => void`
- `placeholder`: `string`, default `'Search'`
- `empty`: `string`, default `'No results'`
- `className`: `string`

## Types

```ts
interface SearchItem {
  id: string;
  label: string;
  hint?: string;
  icon?: React.ReactNode;
}
```

## Example

```tsx
import { SearchBar } from '@/components/ui/search-bar';
import { toast } from '@/components/ui/toast';

const items = ['Employee directory', 'Leave approvals', 'Payroll run', 'Attendance report', 'Org chart', 'Recruitment pipeline', 'Performance reviews'].map((label, i) => ({ id: String(i), label, hint: i < 4 ? 'HRMS' : 'Page' }));

export default function SearchBarDemo() {
  return <SearchBar className="w-full max-w-sm" items={items} recent={items.slice(0, 3)} placeholder="Search pages" onSelect={(i) => toast.info(`Open ${i.label}`)} />;
}
```

## Without React

- HTML and htmx: `<bef-search-bar>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/search-bar.json
- Flutter: `BefSearchItem`, `BefSearchBar`, added with `npx github:RandomKid24/befui add search-bar --flutter`

Source: https://befui.vercel.app/r/search-bar.json (`files[0].content`).

# Pagination (`pagination`)

> Page buttons with ellipsis for long ranges.

Group: Navigation. See it work: https://befui.vercel.app/#/components/pagination

## When to use it

- Frame and navigation. Others for this job: `table-of-contents`, `scroll-progress`, `user-menu`, `org-switcher`, `split-pane`.

## Add it

```bash
npx github:RandomKid24/befui add pagination
```

```tsx
import { Pagination } from '@/components/ui/pagination';
```

The file lands in `src/components/ui/pagination.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md), [motion-hooks](https://befui.vercel.app/r/motion-hooks.md).

## Props

### Pagination

- `page` (required): `number`
- `pageCount` (required): `number`
- `onPageChange` (required): `(page: number) => void`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { Pagination } from '@/components/ui/pagination';

export default function PaginationDemo() {
  const [page, setPage] = React.useState(5);
  return <Pagination page={page} pageCount={12} onPageChange={setPage} />;
}
```

## Without React

- HTML and htmx: `<bef-pagination>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/pagination.json
- Flutter: `BefPagination`, added with `npx github:RandomKid24/befui add pagination --flutter`

Source: https://befui.vercel.app/r/pagination.json (`files[0].content`).

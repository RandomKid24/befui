# Breadcrumb (`breadcrumb`)

> Trail of parent pages.

Group: Navigation. See it work: https://befui.vercel.app/#/components/breadcrumb

## When to use it

- Frame and navigation. Others for this job: `pagination`, `table-of-contents`, `scroll-progress`, `user-menu`, `org-switcher`.

## Add it

```bash
npx github:RandomKid24/befui add breadcrumb
```

```tsx
import { Breadcrumb } from '@/components/ui/breadcrumb';
```

The file lands in `src/components/ui/breadcrumb.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### Breadcrumb

- `items` (required): `{ label: string; href?: string }[]`
- `className`: `string`

## Example

```tsx
import { Breadcrumb } from '@/components/ui/breadcrumb';

export default function BreadcrumbDemo() {
  return <Breadcrumb items={[{ label: 'People', href: '#' }, { label: 'Employees', href: '#' }, { label: 'Aarav Mehta' }]} />;
}
```

## Without React

- HTML and htmx: `<bef-breadcrumb>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/breadcrumb.json

Source: https://befui.vercel.app/r/breadcrumb.json (`files[0].content`).

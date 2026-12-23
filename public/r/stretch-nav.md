# Stretch nav (`stretch-nav`)

> A row of views with one highlight that stretches from the old item to the new one: the front edge leaves first and the back edge catches up.

Group: Navigation. See it work: https://befui.vercel.app/#/components/stretch-nav

## When to use it

- Frame and navigation. Others for this job: `tabs`, `breadcrumb`, `pagination`, `table-of-contents`, `scroll-progress`.

## Add it

```bash
npx github:RandomKid24/befui add stretch-nav
```

```tsx
import { StretchNav } from '@/components/ui/stretch-nav';
```

The file lands in `src/components/ui/stretch-nav.tsx`. It comes with: [motion-hooks](https://befui.vercel.app/r/motion-hooks.md).

## Props

### StretchNav
A row of views with one highlight. Moving, its front edge leaves first and the back edge catches up, so it stretches towards the new item.

- `items` (required): `StretchNavItem[]`
- `value` (required): `string`
- `onChange` (required): `(id: string) => void`
- `label`: `string`, default `'Views'`. Accessible name of the navigation
- `className`: `string`

## Types

```ts
interface StretchNavItem { id: string; label: React.ReactNode }
```

## Example

```tsx
import * as React from 'react';
import { StretchNav } from '@/components/ui/stretch-nav';

export default function StretchNavDemo() {
  const [view, setView] = React.useState('overview');
  return <StretchNav value={view} onChange={setView} items={[{ id: 'overview', label: 'Overview' }, { id: 'pipeline', label: 'Pipeline' }, { id: 'activity', label: 'Activity' }, { id: 'team', label: 'Team' }, { id: 'reports', label: 'Reports' }]} />;
}
```

## Without React

- HTML and htmx: `<bef-stretch-nav>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/stretch-nav.json

Source: https://befui.vercel.app/r/stretch-nav.json (`files[0].content`).

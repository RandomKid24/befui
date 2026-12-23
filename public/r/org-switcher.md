# Org switcher (`org-switcher`)

> The workspace dropdown at the top of a sidebar: current workspace and plan, a menu to switch, and a Create workspace row.

Group: Navigation. See it work: https://befui.vercel.app/#/components/org-switcher

## When to use it

- Frame and navigation. Others for this job: `split-pane`, `resizable-panels`, `app-shell`, `sidebar`, `sidebar-workspace`.

## Add it

```bash
npx github:RandomKid24/befui add org-switcher
```

```tsx
import { OrgSwitcher } from '@/components/ui/org-switcher';
```

The file lands in `src/components/ui/org-switcher.tsx`. It comes with: [avatar](https://befui.vercel.app/r/avatar.md), [dropdown-menu](https://befui.vercel.app/r/dropdown-menu.md), [icons](https://befui.vercel.app/r/icons.md).

## Props

### OrgSwitcher
The workspace dropdown at the top of a sidebar: current workspace with its plan, a menu to switch, and an optional "Create workspace" row. Controlled with `value` (the id) and `onChange`.

- `orgs` (required): `Org[]`
- `value` (required): `string`
- `onChange` (required): `(id: string) => void`
- `onCreate`: `() => void`
- `className`: `string`

## Types

```ts
interface Org { id: string; name: string; plan?: string; logo?: string }
```

## Example

```tsx
import * as React from 'react';
import { OrgSwitcher } from '@/components/ui/org-switcher';

const orgs = [
  { id: 'acme', name: 'Acme Inc', plan: 'Pro plan' },
  { id: 'side', name: 'Side Project', plan: 'Free plan' },
  { id: 'studio', name: 'Studio 24', plan: 'Team plan' },
];

export default function OrgSwitcherDemo() {
  const [id, setId] = React.useState('acme');
  return <OrgSwitcher orgs={orgs} value={id} onChange={setId} onCreate={() => {}} />;
}
```

## Without React

- HTML and htmx: `<bef-org-switcher>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/org-switcher.json

Source: https://befui.vercel.app/r/org-switcher.json (`files[0].content`).

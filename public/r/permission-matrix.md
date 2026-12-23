# Permission matrix (`permission-matrix`)

> Roles by permissions grid of checkboxes with per-column toggle and locked roles.

Group: Tables. See it work: https://befui.vercel.app/#/components/permission-matrix

## When to use it

- Show rows of data (roles by permissions). Others for this job: `order-pipeline-table` (orders and their stage), `comparison-table` (plans by features), `virtual-list` (thousands of rows), `sortable-list` (reorder by dragging), `data-table` (sort, search, pages, row selection, column menu).
- Users, roles, keys, billing. Others for this job: `block:user-management`, `block:api-keys-page`, `block:billing-page`, `block:settings-page`, `block:profile-page`.

## Add it

```bash
npx github:RandomKid24/befui add permission-matrix
```

```tsx
import { PermissionMatrix } from '@/components/ui/permission-matrix';
```

The file lands in `src/components/ui/permission-matrix.tsx`. It comes with: [checkbox](https://befui.vercel.app/r/checkbox.md), [table](https://befui.vercel.app/r/table.md).

## Props

### PermissionMatrix
Roles down the side, permissions across the top. `value` maps each role to the permissions it has. Ticking a header column toggles it for every role. Controlled: pass `value` and `onChange`.

- `roles` (required): `{ id: string; label: string; hint?: string }[]`
- `permissions` (required): `{ id: string; label: string }[]`
- `value` (required): `Grants`
- `onChange` (required): `(next: Grants) => void`
- `locked`: `string[]`, default `[]`. Role ids that cannot be edited, e.g. the owner
- `className`: `string`

## Types

```ts
type Grants = Record<string, string[]>;
```

## Example

```tsx
import * as React from 'react';
import { PermissionMatrix, type Grants } from '@/components/ui/permission-matrix';

const roles = [
  { id: 'owner', label: 'Owner', hint: 'Always full access' },
  { id: 'admin', label: 'Admin', hint: 'Manages people and settings' },
  { id: 'finance', label: 'Finance', hint: 'Invoices and payouts' },
  { id: 'manager', label: 'Manager', hint: 'Own team only' },
  { id: 'support', label: 'Support', hint: 'Customer tickets' },
  { id: 'viewer', label: 'Viewer', hint: 'Read-only' },
];
const permissions = [
  { id: 'view', label: 'View' },
  { id: 'create', label: 'Create' },
  { id: 'edit', label: 'Edit' },
  { id: 'delete', label: 'Delete' },
  { id: 'approve', label: 'Approve' },
  { id: 'export', label: 'Export' },
  { id: 'billing', label: 'Billing' },
];

export default function PermissionMatrixDemo() {
  const [grants, setGrants] = React.useState<Grants>({
    owner: ['view', 'create', 'edit', 'delete', 'approve', 'export', 'billing'],
    admin: ['view', 'create', 'edit', 'delete', 'approve', 'export'],
    finance: ['view', 'create', 'edit', 'approve', 'export', 'billing'],
    manager: ['view', 'create', 'edit', 'approve'],
    support: ['view', 'create', 'edit'],
    viewer: ['view'],
  });
  return <PermissionMatrix className="w-full max-w-3xl" roles={roles} permissions={permissions} value={grants} onChange={setGrants} locked={['owner']} />;
}
```

## Without React

- HTML and htmx: `<bef-permission-matrix>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/permission-matrix.json

Source: https://befui.vercel.app/r/permission-matrix.json (`files[0].content`).

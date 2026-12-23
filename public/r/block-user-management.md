# User management (`block:user-management`)

> Team members table with search, sort, role and status, row actions (suspend, remove) and an invite dialog with validation.

A whole screen, Account. See it work: https://befui.vercel.app/#/blocks/user-management

## When to use it

- Users, roles, keys, billing. Others for this job: `block:api-keys-page`, `block:billing-page`, `block:settings-page`, `block:profile-page`, `block:notifications-page`.

## Add it

```bash
npx github:RandomKid24/befui add block:user-management
```

```tsx
import UserManagement from '@/blocks/user-management';

<UserManagement />
```

The file lands in `src/blocks/user-management.tsx`. It comes with: [avatar](https://befui.vercel.app/r/avatar.md), [badge](https://befui.vercel.app/r/badge.md), [button](https://befui.vercel.app/r/button.md), [data-table](https://befui.vercel.app/r/data-table.md), [dialog](https://befui.vercel.app/r/dialog.md), [dropdown-menu](https://befui.vercel.app/r/dropdown-menu.md), [icons](https://befui.vercel.app/r/icons.md), [input](https://befui.vercel.app/r/input.md), [label](https://befui.vercel.app/r/label.md), [select](https://befui.vercel.app/r/select.md), [toast](https://befui.vercel.app/r/toast.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-user-management.json (`files[0].content`).

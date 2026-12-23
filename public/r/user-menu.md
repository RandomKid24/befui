# User menu (`user-menu`)

> Avatar button for the topbar that opens a menu with name, email, your links and Sign out.

Group: Navigation. See it work: https://befui.vercel.app/#/components/user-menu

## When to use it

- Frame and navigation. Others for this job: `org-switcher`, `split-pane`, `resizable-panels`, `app-shell`, `sidebar`.

## Add it

```bash
npx github:RandomKid24/befui add user-menu
```

```tsx
import { UserMenu } from '@/components/ui/user-menu';
```

The file lands in `src/components/ui/user-menu.tsx`. It comes with: [avatar](https://befui.vercel.app/r/avatar.md), [dropdown-menu](https://befui.vercel.app/r/dropdown-menu.md), [icons](https://befui.vercel.app/r/icons.md).

## Props

### UserMenu
Avatar button in the topbar that opens a menu: name and email on top, your `items`, then Sign out. Pass `onSignOut` to show the Sign out row.

- `name` (required): `string`
- `email`: `string`
- `src`: `string`
- `items`: `UserMenuItem[]`, default `[]`
- `onSignOut`: `() => void`

## Types

```ts
interface UserMenuItem {
  label: string;
  icon?: React.ReactNode;
  onSelect?: () => void;
}
```

## Example

```tsx
import { SettingsIcon, UserCircleIcon, WalletIcon } from '@/components/ui/icons';
import { toast } from '@/components/ui/toast';
import { UserMenu } from '@/components/ui/user-menu';

export default function UserMenuDemo() {
  return (
    <UserMenu
      name="Aarav Mehta"
      email="aarav@acme.co"
      items={[
        { label: 'Profile', icon: <UserCircleIcon /> },
        { label: 'Billing', icon: <WalletIcon /> },
        { label: 'Settings', icon: <SettingsIcon /> },
      ]}
      onSignOut={() => toast.success('Signed out')}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-user-menu>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/user-menu.json
- Flutter: `BefUserMenuItem`, `BefUserMenu`, added with `npx github:RandomKid24/befui add user-menu --flutter`

Source: https://befui.vercel.app/r/user-menu.json (`files[0].content`).

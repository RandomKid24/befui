# Settings sidebar (`sidebar-settings`)

> Plain text menu beside a settings page: group headings, one line per page, current page filled, and a red danger item.

Group: Navigation. See it work: https://befui.vercel.app/#/components/sidebar-settings

## When to use it

- Frame and navigation. Others for this job: `sidebar-docs`, `floating-shell` (menu floating over a backdrop), `settings-layout`, `navbar`, `navigation-menu`.

## Add it

```bash
npx github:RandomKid24/befui add sidebar-settings
```

```tsx
import { SidebarSettings } from '@/components/ui/sidebar-settings';
```

The file lands in `src/components/ui/sidebar-settings.tsx`. It comes with: [motion-hooks](https://befui.vercel.app/r/motion-hooks.md).

## Props

### SidebarSettings
The plain text menu beside a settings page: small group headings, one line per page, the current one filled. No icons, so long labels stay readable.

- `groups` (required): `SettingsGroup[]`
- `value` (required): `string`
- `onChange` (required): `(id: string) => void`
- `title`: `string`, default `'Settings'`
- `className`: `string`

## Types

```ts
interface SettingsGroup { label: string; items: { id: string; label: string; /** Red text, for things like Delete account. */ danger?: boolean }[] }
```

## Example

```tsx
import * as React from 'react';
import { SidebarSettings } from '@/components/ui/sidebar-settings';

function Page({ title }: { title: string }) {
  return (
    <div className="flex-1 p-6">
      <h3 className="text-lg font-semibold capitalize">{title}</h3>
      <div className="mt-4 grid gap-2"><div className="h-3 w-3/4 rounded bg-muted" /><div className="h-3 w-1/2 rounded bg-muted" /><div className="h-24 rounded-lg bg-muted/60" /></div>
    </div>
  );
}

const groups = [
  { label: 'Account', items: [{ id: 'profile', label: 'Profile' }, { id: 'security', label: 'Password and security' }, { id: 'notifications', label: 'Notifications' }] },
  { label: 'Workspace', items: [{ id: 'general', label: 'General' }, { id: 'members', label: 'Members and roles' }, { id: 'billing', label: 'Billing' }, { id: 'integrations', label: 'Integrations' }] },
  { label: 'Danger zone', items: [{ id: 'delete', label: 'Delete workspace', danger: true }] },
];

export default function SidebarSettingsDemo() {
  const [v, setV] = React.useState('profile');
  return (
    <div className="flex h-[26rem] w-full max-w-3xl overflow-hidden rounded-xl border bg-background">
      <SidebarSettings groups={groups} value={v} onChange={setV} />
      <Page title={v} />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-sidebar-settings>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/sidebar-settings.json

Source: https://befui.vercel.app/r/sidebar-settings.json (`files[0].content`).

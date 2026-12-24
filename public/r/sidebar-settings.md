# Settings sidebar (`sidebar-settings`)

> Plain text menu beside a settings page: group headings, one line per page, current page filled, and a red danger item.

Group: Navigation. See it work: https://befui.vercel.app/components/sidebar-settings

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

// title, one line on it, then the settings: name, value
const pages: Record<string, [string, string, [string, string][]]> = {
  profile: ['Profile', 'What your team sees.', [['Full name', 'Meera Iyer'], ['Work email', 'meera@aureole.in'], ['Job', 'Head of People'], ['Time zone', 'Kolkata, GMT+5:30']]],
  security: ['Password and security', 'Keep your account yours.', [['Password', 'Changed 3 months ago'], ['Two-step sign in', 'On, with an app'], ['Signed in on', 'MacBook, iPhone']]],
  notifications: ['Notifications', 'What we may write to you about.', [['Leave requests', 'Email and phone'], ['Payslips', 'Email'], ['Weekly summary', 'Off']]],
  general: ['General', 'For the whole workspace.', [['Workspace name', 'Aureole'], ['Address', 'aureole.example.com'], ['Week starts on', 'Monday']]],
  members: ['Members and roles', 'Who can do what.', [['Owners', '2 people'], ['Admins', '5 people'], ['Members', '121 people']]],
  billing: ['Billing', 'Your plan and what it costs.', [['Plan', 'Business, yearly'], ['Next bill', '14 January, ₹1,66,272'], ['Bills go to', 'accounts@aureole.in']]],
  integrations: ['Integrations', 'Tools that are connected.', [['Google Workspace', 'Connected'], ['Slack', 'Connected'], ['Tally', 'Not connected']]],
  delete: ['Delete workspace', 'This removes all 128 people and their files. It cannot be undone.', [['Last export', 'Never']]],
};

function Page({ id }: { id: string }) {
  const [title, about, settings] = pages[id]!;
  return (
    <div className="min-w-80 flex-1 overflow-auto p-6">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-1 text-[13px] text-muted-foreground">{about}</p>
      <ul className="mt-4 divide-y rounded-lg border text-[13px]">
        {settings.map(([name, value]) => <li key={name} className="flex items-center gap-4 px-4 py-2.5"><span className="w-32 shrink-0 text-muted-foreground">{name}</span><span className="min-w-0 flex-1 truncate font-medium">{value}</span><button type="button" aria-label={`Change ${name.toLowerCase()}`} className="shrink-0 rounded font-medium text-primary outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring">Change</button></li>)}
      </ul>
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
    <div className="flex h-[28rem] w-full overflow-x-auto overflow-y-hidden rounded-xl border bg-background">
      <SidebarSettings groups={groups} value={v} onChange={setV} />
      <Page id={v} />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-sidebar-settings>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/sidebar-settings.json

Source: https://befui.vercel.app/r/sidebar-settings.json (`files[0].content`).

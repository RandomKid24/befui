# Settings layout (`settings-layout`)

> Settings page frame: vertical section list on the left, SettingsSection rows (title and help on the left, controls on the right).

Group: Layout. See it work: https://befui.vercel.app/#/components/settings-layout

## When to use it

- Frame and navigation. Others for this job: `navbar`, `navigation-menu`, `menubar`, `bottom-nav`, `dock`.

## Add it

```bash
npx github:RandomKid24/befui add settings-layout
```

```tsx
import { SettingsLayout, SettingsSection } from '@/components/ui/settings-layout';
```

The file lands in `src/components/ui/settings-layout.tsx`.

## Props

### SettingsLayout
Two-column settings page: a vertical section list on the left (a scrolling strip on mobile), the active section on the right. Controlled: pass `value` and `onChange`. Fill the right side with SettingsSection blocks.

- `items` (required): `SettingsNavItem[]`
- `value` (required): `string`
- `onChange` (required): `(id: string) => void`
- `children` (required): `React.ReactNode`
- `className`: `string`

### SettingsSection
One settings group: title and help text on the left, the controls on the right. Stack several with dividers.

- `title` (required): `string`
- `description`: `string`
- `children` (required): `React.ReactNode`
- `className`: `string`

## Types

```ts
interface SettingsNavItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
}
```

## Example

```tsx
import * as React from 'react';
import { BellIcon, LockIcon, UserIcon } from '@/components/ui/icons';
import { Input } from '@/components/ui/input';
import { Field } from '@/components/ui/label';
import { SettingsLayout, SettingsSection } from '@/components/ui/settings-layout';
import { Switch } from '@/components/ui/switch';

export default function SettingsLayoutDemo() {
  const [tab, setTab] = React.useState('profile');
  const [email, setEmail] = React.useState(true);
  return (
    <SettingsLayout
      className="w-[48rem] max-w-full"
      value={tab}
      onChange={setTab}
      items={[
        { id: 'profile', label: 'Profile', icon: <UserIcon /> },
        { id: 'notifications', label: 'Notifications', icon: <BellIcon /> },
        { id: 'security', label: 'Security', icon: <LockIcon /> },
      ]}
    >
      {tab === 'profile' && (
        <SettingsSection title="Personal info" description="Shown to teammates.">
          <Field label="Full name"><Input defaultValue="Aarav Mehta" /></Field>
          <Field label="Email"><Input type="email" defaultValue="aarav@acme.co" /></Field>
        </SettingsSection>
      )}
      {tab === 'notifications' && (
        <SettingsSection title="Email" description="Choose what lands in your inbox.">
          <label className="flex items-center justify-between gap-3 text-sm">Weekly summary <Switch checked={email} onCheckedChange={setEmail} /></label>
        </SettingsSection>
      )}
      {tab === 'security' && (
        <SettingsSection title="Password" description="Use at least 12 characters.">
          <Field label="New password"><Input type="password" /></Field>
        </SettingsSection>
      )}
    </SettingsLayout>
  );
}
```

## Without React

- HTML and htmx: `<bef-settings-layout>`, `<bef-settings-section>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/settings-layout.json

Source: https://befui.vercel.app/r/settings-layout.json (`files[0].content`).

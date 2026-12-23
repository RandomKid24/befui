# Notification preferences (`notification-preferences`)

> Grid of events by channel (email, push, SMS, in-app) with a switch per cell and a switch per channel.

Group: Inputs. See it work: https://befui.vercel.app/#/components/notification-preferences

## When to use it

- Tell the user. Others for this job: `cookie-consent`, `update-progress`, `toast` (passes by), `alert` (inline), `banner` (whole page).

## Add it

```bash
npx github:RandomKid24/befui add notification-preferences
```

```tsx
import { NotificationPreferences } from '@/components/ui/notification-preferences';
```

The file lands in `src/components/ui/notification-preferences.tsx`. It comes with: [switch](https://befui.vercel.app/r/switch.md).

## Props

### NotificationPreferences
Settings grid: what to be told about (rows) and where (channel columns), each cell a switch. `value` maps an event id to its enabled channels. Header switches turn a whole channel on or off. Controlled.

- `events` (required): `{ id: string; label: string; description?: string }[]`
- `channels` (required): `{ id: string; label: string }[]`
- `value` (required): `Preferences`
- `onChange` (required): `(next: Preferences) => void`
- `className`: `string`

## Types

```ts
type Preferences = Record<string, string[]>;
```

## Example

```tsx
import * as React from 'react';
import { NotificationPreferences, type Preferences } from '@/components/ui/notification-preferences';

export default function NotificationPreferencesDemo() {
  const [v, setV] = React.useState<Preferences>({ leave: ['email', 'push', 'app'], payroll: ['email'], mention: ['push', 'app'], digest: ['email'], security: ['email', 'sms', 'push', 'app'] });
  return (
    <NotificationPreferences
      className="max-w-2xl"
      value={v}
      onChange={setV}
      channels={[{ id: 'email', label: 'Email' }, { id: 'push', label: 'Push' }, { id: 'sms', label: 'SMS' }, { id: 'app', label: 'In-app' }]}
      events={[
        { id: 'leave', label: 'Leave requests', description: 'Submitted, approved or rejected' },
        { id: 'payroll', label: 'Payslips', description: 'When a new payslip is ready' },
        { id: 'mention', label: 'Mentions and comments' },
        { id: 'digest', label: 'Weekly digest', description: 'Monday summary of your team' },
        { id: 'security', label: 'Security alerts', description: 'New sign-ins and password changes' },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-notification-preferences>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/notification-preferences.json
- Flutter: `BefPrefEvent`, `BefPrefChannel`, `BefNotificationPreferences`, added with `npx github:RandomKid24/befui add notification-preferences --flutter`

Source: https://befui.vercel.app/r/notification-preferences.json (`files[0].content`).

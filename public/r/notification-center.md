# Notification center (`notification-center`)

> Bell with an unread count and a popover list. Click marks read, Mark all read clears it.

Group: Feedback. See it work: https://befui.vercel.app/#/components/notification-center

## When to use it

- Tell the user (bell and list). Others for this job: `notification-preferences`, `cookie-consent`, `update-progress`, `toast` (passes by), `alert` (inline).

## Add it

```bash
npx github:RandomKid24/befui add notification-center
```

```tsx
import { NotificationCenter } from '@/components/ui/notification-center';
```

The file lands in `src/components/ui/notification-center.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md), [popover](https://befui.vercel.app/r/popover.md).

## Props

### NotificationCenter
Bell with an unread count. The popover lists notices; clicking one marks it read, and "Mark all read" clears the count.

- `notices` (required): `Notice[]`
- `onChange` (required): `(next: Notice[]) => void`. Called with the new list when something is marked read
- `onOpenNotice`: `(n: Notice) => void`
- `className`: `string`

## Types

```ts
interface Notice {
  id: string;
  title: string;
  body?: string;
  time: string;
  read?: boolean;
}
```

## Example

```tsx
import * as React from 'react';
import { NotificationCenter, type Notice } from '@/components/ui/notification-center';

export default function NotificationCenterDemo() {
  const [notices, setNotices] = React.useState<Notice[]>([
    { id: '1', title: 'Priya requested 2 days leave', body: 'Nov 4 to Nov 5, needs your approval', time: '2m' },
    { id: '2', title: 'Payroll for October is ready', body: 'Review and release before the 28th', time: '1h' },
    { id: '3', title: 'New hire: Arjun joins Monday', time: '3h', read: true },
  ]);
  return <NotificationCenter notices={notices} onChange={setNotices} />;
}
```

## Without React

- HTML and htmx: `<bef-notification-center>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/notification-center.json
- Flutter: `BefNotice`, `BefNotificationCenter`, added with `npx github:RandomKid24/befui add notification-center --flutter`

Source: https://befui.vercel.app/r/notification-center.json (`files[0].content`).

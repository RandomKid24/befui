# Notifications page (`block:notifications-page`)

> Full-page inbox with All and Unread tabs, mark as read and mark all read.

A whole screen, Account. See it work: https://befui.vercel.app/#/blocks/notifications-page

## When to use it

- Users, roles, keys, billing. Others for this job: `permission-matrix`, `block:user-management`, `block:api-keys-page`, `block:billing-page`, `block:settings-page`.

## Add it

```bash
npx github:RandomKid24/befui add block:notifications-page
```

```tsx
import NotificationsPage from '@/blocks/notifications-page';

<NotificationsPage />
```

The file lands in `src/blocks/notifications-page.tsx`. It comes with: [avatar](https://befui.vercel.app/r/avatar.md), [button](https://befui.vercel.app/r/button.md), [card](https://befui.vercel.app/r/card.md), [empty-state](https://befui.vercel.app/r/empty-state.md), [icons](https://befui.vercel.app/r/icons.md), [tabs](https://befui.vercel.app/r/tabs.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-notifications-page.json (`files[0].content`).

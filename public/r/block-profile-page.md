# Profile page (`block:profile-page`)

> Cover and avatar header with actions, then About (details list) and Activity (timeline) tabs.

A whole screen, Account. See it work: https://befui.vercel.app/#/blocks/profile-page

## When to use it

- Users, roles, keys, billing. Others for this job: `block:notifications-page`, `permission-matrix`, `block:user-management`, `block:api-keys-page`, `block:billing-page`.

## Add it

```bash
npx github:RandomKid24/befui add block:profile-page
```

```tsx
import ProfilePage from '@/blocks/profile-page';

<ProfilePage />
```

The file lands in `src/blocks/profile-page.tsx`. It comes with: [avatar](https://befui.vercel.app/r/avatar.md), [badge](https://befui.vercel.app/r/badge.md), [button](https://befui.vercel.app/r/button.md), [card](https://befui.vercel.app/r/card.md), [description-list](https://befui.vercel.app/r/description-list.md), [icons](https://befui.vercel.app/r/icons.md), [tabs](https://befui.vercel.app/r/tabs.md), [timeline](https://befui.vercel.app/r/timeline.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-profile-page.json (`files[0].content`).

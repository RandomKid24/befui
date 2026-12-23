# Settings page (`block:settings-page`)

> Profile form with photo and phone number, notification switches and language and time zone, in tabs.

A whole screen, Account. See it work: https://befui.vercel.app/#/blocks/settings-page

## When to use it

- Users, roles, keys, billing. Others for this job: `block:profile-page`, `block:notifications-page`, `permission-matrix`, `block:user-management`, `block:api-keys-page`.

## Add it

```bash
npx github:RandomKid24/befui add block:settings-page
```

```tsx
import SettingsPage from '@/blocks/settings-page';

<SettingsPage />
```

The file lands in `src/blocks/settings-page.tsx`. It comes with: [avatar](https://befui.vercel.app/r/avatar.md), [button](https://befui.vercel.app/r/button.md), [card](https://befui.vercel.app/r/card.md), [input](https://befui.vercel.app/r/input.md), [label](https://befui.vercel.app/r/label.md), [phone-input](https://befui.vercel.app/r/phone-input.md), [select](https://befui.vercel.app/r/select.md), [switch](https://befui.vercel.app/r/switch.md), [tabs](https://befui.vercel.app/r/tabs.md), [toast](https://befui.vercel.app/r/toast.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-settings-page.json (`files[0].content`).

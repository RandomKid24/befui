# API keys page (`block:api-keys-page`)

> Create, reveal, copy and revoke keys, with a masked secret and an empty state.

A whole screen, Account. See it work: https://befui.vercel.app/#/blocks/api-keys-page

## When to use it

- Users, roles, keys, billing. Others for this job: `block:billing-page`, `block:settings-page`, `block:profile-page`, `block:notifications-page`, `permission-matrix`.

## Add it

```bash
npx github:RandomKid24/befui add block:api-keys-page
```

```tsx
import ApiKeysPage from '@/blocks/api-keys-page';

<ApiKeysPage />
```

The file lands in `src/blocks/api-keys-page.tsx`. It comes with: [badge](https://befui.vercel.app/r/badge.md), [button](https://befui.vercel.app/r/button.md), [card](https://befui.vercel.app/r/card.md), [copy-button](https://befui.vercel.app/r/copy-button.md), [empty-state](https://befui.vercel.app/r/empty-state.md), [icons](https://befui.vercel.app/r/icons.md), [input](https://befui.vercel.app/r/input.md), [toast](https://befui.vercel.app/r/toast.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-api-keys-page.json (`files[0].content`).

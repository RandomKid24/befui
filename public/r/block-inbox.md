# Inbox (`block:inbox`)

> Two-pane mail view: searchable list with unread dots, message reader with reply, archive and delete. Single pane on mobile.

A whole screen, App pages. See it work: https://befui.vercel.app/#/blocks/inbox

## When to use it

- Messages. Others for this job: `block:chat-app`, `comment-thread`.

## Add it

```bash
npx github:RandomKid24/befui add block:inbox
```

```tsx
import Inbox from '@/blocks/inbox';

<Inbox />
```

The file lands in `src/blocks/inbox.tsx`. It comes with: [avatar](https://befui.vercel.app/r/avatar.md), [button](https://befui.vercel.app/r/button.md), [empty-state](https://befui.vercel.app/r/empty-state.md), [icons](https://befui.vercel.app/r/icons.md), [search-input](https://befui.vercel.app/r/search-input.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-inbox.json (`files[0].content`).

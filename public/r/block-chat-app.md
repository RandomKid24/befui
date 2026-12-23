# Chat app (`block:chat-app`)

> Conversation list with unread badges beside a thread with a composer and a typing indicator.

A whole screen, App pages. See it work: https://befui.vercel.app/#/blocks/chat-app

## When to use it

- Messages. Others for this job: `comment-thread`, `block:inbox`.

## Add it

```bash
npx github:RandomKid24/befui add block:chat-app
```

```tsx
import ChatApp from '@/blocks/chat-app';

<ChatApp />
```

The file lands in `src/blocks/chat-app.tsx`. It comes with: [avatar](https://befui.vercel.app/r/avatar.md), [badge](https://befui.vercel.app/r/badge.md), [chat](https://befui.vercel.app/r/chat.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-chat-app.json (`files[0].content`).

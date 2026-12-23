# Chat (`chat`)

> Message bubbles with avatars, timestamps, a typing indicator and a composer. Enter sends.

Group: Display. See it work: https://befui.vercel.app/#/components/chat

## When to use it

- People and conversation. Others for this job: `comment-thread`, `review-inbox`, `team-invite`, `swipe-actions`, `avatar`.

## Add it

```bash
npx github:RandomKid24/befui add chat
```

```tsx
import { Chat } from '@/components/ui/chat';
```

The file lands in `src/components/ui/chat.tsx`. It comes with: [avatar](https://befui.vercel.app/r/avatar.md), [icons](https://befui.vercel.app/r/icons.md).

## Props

### Chat
Message list with a composer. `me` is your name: those bubbles sit right in the primary color, the rest on the left with an avatar. Enter sends, Shift+Enter adds a line. Scrolls to the newest message. Pass `typing` (a name) to show "is typing".

- `messages` (required): `ChatMessage[]`
- `me` (required): `string`
- `onSend` (required): `(text: string) => void`
- `typing`: `string`
- `placeholder`: `string`, default `'Write a message'`
- `className`: `string`

## Types

```ts
interface ChatMessage {
  id: string;
  from: string;
  text: React.ReactNode;
  at: Date | string | number;
}
```

## Example

```tsx
import * as React from 'react';
import { Chat, type ChatMessage } from '@/components/ui/chat';

const m = (id: string, from: string, text: string, ago: number): ChatMessage => ({ id, from, text, at: Date.now() - ago * 60000 });

export default function ChatDemo() {
  const [messages, setMessages] = React.useState<ChatMessage[]>([
    m('1', 'Diya Rao', 'Hey! Did the offer letter go out to Kabir?', 14),
    m('2', 'Diya Rao', 'He is asking about the joining date.', 13),
    m('3', 'You', 'Sent it this morning. Joining is 3 Nov.', 9),
    m('4', 'Diya Rao', 'Perfect, I will update the onboarding board.', 8),
  ]);
  const [typing, setTyping] = React.useState<string>();
  const send = (text: string) => {
    setMessages((l) => [...l, { id: String(Date.now()), from: 'You', text, at: Date.now() }]);
    setTyping('Diya Rao');
    setTimeout(() => {
      setTyping(undefined);
      setMessages((l) => [...l, { id: String(Date.now()), from: 'Diya Rao', text: 'Got it, thanks!', at: Date.now() }]);
    }, 1500);
  };
  return <Chat me="You" messages={messages} onSend={send} typing={typing} />;
}
```

## Without React

- HTML and htmx: `<bef-chat>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/chat.json
- Flutter: `BefChatMessage`, `BefChat`, added with `npx github:RandomKid24/befui add chat --flutter`

Source: https://befui.vercel.app/r/chat.json (`files[0].content`).

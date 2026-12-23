# AI chat (`ai-chat`)

> A whole AI chat in one piece: a conversation that follows the newest message with a Latest button, a greeting and starter prompts while empty, a thinking row and the prompt box pinned below.

Group: AI. See it work: https://befui.vercel.app/#/components/ai-chat

## When to use it

- AI features. Others for this job: `ai-message`, `prompt-input`, `prompt-suggestions`, `streaming-text`, `thinking`.

## Add it

```bash
npx github:RandomKid24/befui add ai-chat
```

```tsx
import { AiChat } from '@/components/ui/ai-chat';
```

The file lands in `src/components/ui/ai-chat.tsx`. It comes with: [ai-message](https://befui.vercel.app/r/ai-message.md), [icons](https://befui.vercel.app/r/icons.md), [prompt-input](https://befui.vercel.app/r/prompt-input.md), [prompt-suggestions](https://befui.vercel.app/r/prompt-suggestions.md), [thinking](https://befui.vercel.app/r/thinking.md).

## Props

### AiChat
A whole AI chat in one piece: the conversation (sticks to the newest message, with a "Latest" button when you scroll up), a greeting and starter prompts while it is empty, a Thinking row while `thinking`, and the PromptInput pinned at the bottom. Give it a height with `className` (e.g. h-[32rem]). Controlled: you own `messages` and `value`.

- `messages` (required): `AiChatMessage[]`
- `value` (required): `string`
- `onValueChange` (required): `(v: string) => void`
- `onSubmit` (required): `(v: string) => void`
- `onStop`: `() => void`
- `streaming`: `boolean`, default `false`
- `thinking`: `boolean`, default `false`
- `greeting`: `React.ReactNode`, default `'How can I help?'`
- `suggestions`: `Suggestion[]`
- `onSuggestion`: `(s: Suggestion) => void`
- `placeholder`: `string`
- `className`: `string`

## Types

```ts
interface AiChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: React.ReactNode;
  /** Plain text of an assistant message, for its Copy button. */
  plain?: string;
  streaming?: boolean;
}

interface Suggestion { id: string; label: string; hint?: string; icon?: React.ReactNode }
```

## Example

```tsx
import * as React from 'react';
import { AiChat, type AiChatMessage } from '@/components/ui/ai-chat';
import { CalendarIcon, FileTextIcon, UsersIcon } from '@/components/ui/icons';
import type { Suggestion } from '@/components/ui/prompt-suggestions';
import { StreamingText } from '@/components/ui/streaming-text';

const suggestions: Suggestion[] = [
  { id: '1', label: 'Summarise this week', hint: 'Attendance, leave and approvals', icon: <CalendarIcon /> },
  { id: '2', label: 'Draft an offer letter', hint: 'From a role and a salary', icon: <FileTextIcon /> },
  { id: '3', label: 'Who is out tomorrow?', hint: 'Across all teams', icon: <UsersIcon /> },
];

const replies = [
  'Here is the short version: 142 people are in, 9 are on leave, and 6 approvals are waiting for you. Attendance is up 2% on last week.',
  'Sure. I would start with the role, the band and the joining date, then add the notice period and the probation terms. Want me to draft it?',
];

export default function AiChatDemo() {
  const [messages, setMessages] = React.useState<AiChatMessage[]>([]);
  const [value, setValue] = React.useState('');
  const [thinking, setThinking] = React.useState(false);
  const [streaming, setStreaming] = React.useState(false);
  const n = React.useRef(0);
  const timers = React.useRef<ReturnType<typeof setTimeout>[]>([]);
  const send = (text: string) => {
    const reply = replies[n.current++ % replies.length]!;
    setValue('');
    setMessages((l) => [...l, { id: `u${Date.now()}`, role: 'user', content: text }]);
    setThinking(true);
    timers.current.push(setTimeout(() => {
      setThinking(false);
      setStreaming(true);
      setMessages((l) => [...l, { id: `a${Date.now()}`, role: 'assistant', plain: reply, streaming: true, content: <StreamingText text={reply} speed={20} caret={false} onDone={() => { setStreaming(false); setMessages((m) => m.map((x) => ({ ...x, streaming: false }))); }} /> }]);
    }, 1400));
  };
  const stop = () => { timers.current.forEach(clearTimeout); setThinking(false); setStreaming(false); setMessages((m) => m.map((x) => ({ ...x, streaming: false }))); };
  return (
    <AiChat
      className="max-w-2xl"
      messages={messages}
      value={value}
      onValueChange={setValue}
      onSubmit={send}
      onStop={stop}
      thinking={thinking}
      streaming={streaming || thinking}
      greeting="What are you working on?"
      suggestions={suggestions}
      onSuggestion={(s) => send(s.label)}
      placeholder="Message the assistant"
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-ai-chat>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/ai-chat.json
- Flutter: `BefChatEntry`, `BefAiChat`, added with `npx github:RandomKid24/befui add ai-chat --flutter`

Source: https://befui.vercel.app/r/ai-chat.json (`files[0].content`).

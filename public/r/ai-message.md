# AI message (`ai-message`)

> One message in an AI chat: a right-aligned user bubble, or an assistant answer with copy, regenerate and thumbs actions and a blinking caret while it streams.

Group: AI. See it work: https://befui.vercel.app/#/components/ai-message

## When to use it

- AI features. Others for this job: `prompt-input`, `prompt-suggestions`, `streaming-text`, `thinking`, `tool-call`.

## Add it

```bash
npx github:RandomKid24/befui add ai-message
```

```tsx
import { AiMessage } from '@/components/ui/ai-message';
```

The file lands in `src/components/ui/ai-message.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### AiMessage
One message in an AI conversation. `role="user"` is a right-aligned bubble; `role="assistant"` is plain text with a sparkle avatar and an action row (copy, regenerate, thumbs). While `streaming` a caret blinks at the end. Pass `plain` text to enable Copy.

- `role` (required): `'user' | 'assistant'`
- `children` (required): `React.ReactNode`
- `plain`: `string`. The message as text, copied by the Copy button
- `streaming`: `boolean`, default `false`
- `onRegenerate`: `() => void`
- `feedback`: `'up' | 'down' | null`
- `onFeedback`: `(v: 'up' | 'down' | null) => void`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { AiMessage } from '@/components/ui/ai-message';
import { Cite } from '@/components/ui/sources';

export default function AiMessageDemo() {
  const [fb, setFb] = React.useState<'up' | 'down' | null>(null);
  const answer = 'Carry-forward is capped at 12 days a year, and anything above that lapses on 31 March.';
  return (
    <div className="grid w-full max-w-xl gap-6">
      <AiMessage role="user">How many leave days can I carry forward?</AiMessage>
      <AiMessage role="assistant" plain={answer} onRegenerate={() => {}} feedback={fb} onFeedback={setFb}>
        <p>Carry-forward is capped at <strong>12 days</strong> a year<Cite n={1} href="#policy" title="Leave policy 2025" />, and anything above that lapses on 31 March<Cite n={2} href="#faq" title="Leave FAQ" />.</p>
        <p>Casual leave does not carry forward at all.</p>
      </AiMessage>
      <AiMessage role="assistant" streaming>Checking the policy for the part about encashment</AiMessage>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-ai-message>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/ai-message.json
- Flutter: `BefAiMessage`, added with `npx github:RandomKid24/befui add ai-message --flutter`

Source: https://befui.vercel.app/r/ai-message.json (`files[0].content`).

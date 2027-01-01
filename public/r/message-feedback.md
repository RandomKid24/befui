# Message feedback (`message-feedback`)

> Thumbs up or down for an AI answer, then reasons and an optional note. Sends once, only when the person presses Send.

Group: AI. See it work: https://befui.vercel.app/components/message-feedback

## When to use it

- AI features. Others for this job: `token-meter`, `eval-table`, `voice-wave`, `voice-thread`, `voice-shapes`.

## Add it

```bash
npx github:RandomKid24/befui add message-feedback
```

```tsx
import { MessageFeedback } from '@/components/ui/message-feedback';
```

The file lands in `src/components/ui/message-feedback.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md).

## Props

### MessageFeedback
Thumbs up and down for an AI answer, then a short follow-up: pick reasons and add a note. Fires `onSubmit` once with the rating, reasons and comment, then thanks the person. Thumbs alone fire nothing until Send, so a mis-tap costs nothing.

- `onSubmit`: `(f: Feedback) => void`
- `reasons`: `{ up: string[]; down: string[] }`, default `defaults`
- `className`: `string`

## Types

```ts
interface Feedback { rating: 'up' | 'down'; reasons: string[]; comment: string }
```

## Example

```tsx
import { MessageFeedback } from '@/components/ui/message-feedback';

export default function MessageFeedbackDemo() {
  return <MessageFeedback className="w-96 max-w-full" />;
}
```

## Without React

- HTML and htmx: `<bef-message-feedback>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/message-feedback.json

Source: https://befui.vercel.app/r/message-feedback.json (`files[0].content`).

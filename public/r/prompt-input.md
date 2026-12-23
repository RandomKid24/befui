# Prompt input (`prompt-input`)

> The box you type a prompt into: grows with the text, Enter sends, Shift+Enter adds a line, and the send button turns into Stop while a reply streams.

Group: AI. See it work: https://befui.vercel.app/#/components/prompt-input

## When to use it

- AI features. Others for this job: `prompt-suggestions`, `streaming-text`, `thinking`, `tool-call`, `agent-trace`.

## Add it

```bash
npx github:RandomKid24/befui add prompt-input
```

```tsx
import { PromptInput } from '@/components/ui/prompt-input';
```

The file lands in `src/components/ui/prompt-input.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### PromptInput
The box you type a prompt into: grows with the text up to `maxRows`, Enter sends, Shift+Enter adds a line. While `streaming` the send button becomes Stop and calls `onStop`. Put attach buttons or a model picker in `leading`. Controlled: `value` and `onValueChange`.

- `value` (required): `string`
- `onValueChange` (required): `(v: string) => void`
- `onSubmit` (required): `(v: string) => void`
- `onStop`: `() => void`
- `streaming`: `boolean`, default `false`
- `placeholder`: `string`, default `'Ask anything'`
- `maxRows`: `number`, default `8`
- `maxLength`: `number`
- `disabled`: `boolean`
- `leading`: `React.ReactNode`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { PaperclipIcon } from '@/components/ui/icons';
import { Button } from '@/components/ui/button';
import { PromptInput } from '@/components/ui/prompt-input';

export default function PromptInputDemo() {
  const [value, setValue] = React.useState('');
  const [streaming, setStreaming] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  const send = () => {
    setValue('');
    setStreaming(true);
    timer.current = setTimeout(() => setStreaming(false), 3000);
  };
  const stop = () => { clearTimeout(timer.current); setStreaming(false); };
  return (
    <div className="grid w-full max-w-xl gap-3">
      <PromptInput
        value={value}
        onValueChange={setValue}
        onSubmit={send}
        onStop={stop}
        streaming={streaming}
        maxLength={400}
        placeholder="Ask about leave policy, payroll or onboarding"
        leading={<Button variant="ghost" size="icon-sm" aria-label="Attach a file"><PaperclipIcon /></Button>}
      />
      <p className="text-xs text-muted-foreground">Enter sends, Shift+Enter adds a line. After sending it shows Stop for three seconds.</p>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-prompt-input>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/prompt-input.json
- Flutter: `BefPromptInput`, added with `npx github:RandomKid24/befui add prompt-input --flutter`

Source: https://befui.vercel.app/r/prompt-input.json (`files[0].content`).

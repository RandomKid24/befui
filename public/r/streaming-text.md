# Streaming text (`streaming-text`)

> Text that arrives word by word, each word fading up out of a soft blur, with a caret that follows the last one. Screen readers get the full text at once.

Group: AI. See it work: https://befui.vercel.app/#/components/streaming-text

## When to use it

- AI features. Others for this job: `thinking`, `tool-call`, `agent-trace`, `sources`, `citation-popover`.

## Add it

```bash
npx github:RandomKid24/befui add streaming-text
```

```tsx
import { StreamingText } from '@/components/ui/streaming-text';
```

The file lands in `src/components/ui/streaming-text.tsx`.

## Props

### StreamingText
Text that arrives word by word, each word fading up out of a soft blur, with a caret that follows the last word. Pass the whole `text` and a `speed` in words per second; or grow `text` yourself as tokens arrive and set `speed` high. Screen readers get the full text at once, not the animation. Reduced motion shows everything immediately.

- `text` (required): `string`
- `speed`: `number`, default `14`. Words per second
- `caret`: `boolean`, default `true`
- `onDone`: `() => void`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { Button } from '@/components/ui/button';
import { StreamingText } from '@/components/ui/streaming-text';

const answer = 'Carry-forward is capped at 12 days a year. Anything above that lapses on 31 March, and casual leave does not carry forward at all. If you are close to the cap, apply for leave before the financial year ends.';

export default function StreamingTextDemo() {
  const [run, setRun] = React.useState(0);
  return (
    <div className="grid w-full max-w-lg gap-4">
      <p className="min-h-24 text-sm leading-7"><StreamingText key={run} text={answer} speed={16} /></p>
      <Button variant="outline" size="sm" className="w-fit" onClick={() => setRun((n) => n + 1)}>Replay</Button>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-streaming-text>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/streaming-text.json
- Flutter: `BefStreamingText`, added with `npx github:RandomKid24/befui add streaming-text --flutter`

Source: https://befui.vercel.app/r/streaming-text.json (`files[0].content`).

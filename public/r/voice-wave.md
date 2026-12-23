# Voice wave (`voice-wave`)

> Audio level bars for a voice input: they dance while listening and settle to a line when paused. Drive them with a real level or leave them idle.

Group: AI. See it work: https://befui.vercel.app/#/components/voice-wave

## When to use it

- AI features. Others for this job: `ai-chat`, `ai-message`, `prompt-input`, `prompt-suggestions`, `streaming-text`.

## Add it

```bash
npx github:RandomKid24/befui add voice-wave
```

```tsx
import { VoiceWave } from '@/components/ui/voice-wave';
```

The file lands in `src/components/ui/voice-wave.tsx`.

## Props

### VoiceWave
Audio level bars for a voice input: they dance while `active` and settle to a flat line when not. Give it a real `level` (0 to 1, from an analyser) to drive the height, or leave it out for a gentle idle motion. Use it next to a mic button.

- `active`: `boolean`, default `true`
- `level`: `number`
- `bars`: `number`, default `24`
- `label`: `string`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { MicIcon } from '@/components/ui/icons';
import { Button } from '@/components/ui/button';
import { VoiceWave } from '@/components/ui/voice-wave';

export default function VoiceWaveDemo() {
  const [on, setOn] = React.useState(true);
  return (
    <div className="flex w-full max-w-md items-center gap-3 rounded-2xl border bg-card p-3">
      <Button size="icon" variant={on ? 'primary' : 'outline'} shape="pill" aria-pressed={on} aria-label={on ? 'Stop listening' : 'Start listening'} onClick={() => setOn(!on)}><MicIcon /></Button>
      <VoiceWave active={on} className="flex-1" />
      <span className="w-16 text-end text-xs text-muted-foreground">{on ? 'Listening' : 'Paused'}</span>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-voice-wave>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/voice-wave.json
- Flutter: `BefVoiceWave`, added with `npx github:RandomKid24/befui add voice-wave --flutter`

Source: https://befui.vercel.app/r/voice-wave.json (`files[0].content`).

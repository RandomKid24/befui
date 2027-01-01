# Voice shapes (`voice-shapes`)

> Three more ways to draw a voice assistant: a ring at avatar size, a braid of three strands and a field of dots. Each follows the voice, moves while thinking and shows how far a job is.

Group: AI. See it work: https://befui.vercel.app/components/voice-shapes

## When to use it

- AI features. Others for this job: `ai-chat`, `ai-message`, `prompt-input`, `prompt-suggestions`, `streaming-text`.

## Add it

```bash
npx github:RandomKid24/befui add voice-shapes
```

```tsx
import { VoiceRing, VoiceBraid, VoiceDots } from '@/components/ui/voice-shapes';
```

The file lands in `src/components/ui/voice-shapes.tsx`.

## Props

### VoiceRing
A voice assistant as one closed thread, at avatar size. The voice ripples round it, thinking curls it into a rosette, and `done` closes the circle.

- `state`: `'idle' | 'listening' | 'speaking' | 'thinking' | 'progress'`
- `level`: `number`. How loud the voice is, 0 to 1. Used while listening and speaking
- `done`: `number`. How much of the job is done, 0 to 1. Used in progress
- `label`: `string`. What a screen reader says. Defaults to the state
- `className`: `string`

### VoiceBraid
A voice assistant as three strands. The voice pulls them apart, thinking braids them, and `done` leaves a finished braid behind it.

- `state`: `'idle' | 'listening' | 'speaking' | 'thinking' | 'progress'`
- `level`: `number`. How loud the voice is, 0 to 1. Used while listening and speaking
- `done`: `number`. How much of the job is done, 0 to 1. Used in progress
- `label`: `string`. What a screen reader says. Defaults to the state
- `className`: `string`

### VoiceDots
A voice assistant as a field of dots. The voice lights it from the middle out, thinking sends waves across, and `done` fills it column by column.

- `state`: `'idle' | 'listening' | 'speaking' | 'thinking' | 'progress'`
- `level`: `number`. How loud the voice is, 0 to 1. Used while listening and speaking
- `done`: `number`. How much of the job is done, 0 to 1. Used in progress
- `label`: `string`. What a screen reader says. Defaults to the state
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { Segmented } from '@/components/ui/segmented';
import { VoiceBraid, VoiceDots, VoiceRing, type VoiceShapeState } from '@/components/ui/voice-shapes';

export default function VoiceShapesDemo() {
  const [state, setState] = React.useState<VoiceShapeState>('thinking');
  const [level, setLevel] = React.useState(0);
  const [done, setDone] = React.useState(0);

  // Made-up speech and progress. In your app, pass the real loudness and the real share of the job that is done.
  React.useEffect(() => {
    if (state !== 'speaking' && state !== 'progress') return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const started = performance.now();
    const timer = setInterval(() => {
      const t = (performance.now() - started) / 1000;
      setLevel(still ? 0.5 : Math.max(0, 0.45 + 0.35 * Math.sin(t * 9) * Math.sin(t * 2.3) + 0.2 * Math.random()));
      setDone(Math.min(1, (t / 8) % 1.1));
    }, 50);
    return () => { clearInterval(timer); setLevel(0); setDone(0); };
  }, [state]);

  return (
    <div className="flex w-full max-w-[480px] flex-col items-center gap-4">
      <VoiceRing state={state} level={level} done={done} />
      <VoiceBraid state={state} level={level} done={done} />
      <VoiceDots state={state} level={level} done={done} />
      <Segmented
        value={state}
        onValueChange={setState}
        options={[{ value: 'idle', label: 'Idle' }, { value: 'speaking', label: 'Speaking' }, { value: 'thinking', label: 'Thinking' }, { value: 'progress', label: 'Progress' }]}
      />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-voice-ring>`, `<bef-voice-braid>`, `<bef-voice-dots>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/voice-shapes.json

Source: https://befui.vercel.app/r/voice-shapes.json (`files[0].content`).

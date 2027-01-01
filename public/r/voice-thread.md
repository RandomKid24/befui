# Voice thread (`voice-thread`)

> A voice assistant drawn as one glowing line: it follows the voice, curls into travelling loops while thinking, and gathers the loops at the point reached while a job runs.

Group: AI. See it work: https://befui.vercel.app/components/voice-thread

## When to use it

- AI features. Others for this job: `voice-shapes`, `ai-chat`, `ai-message`, `prompt-input`, `prompt-suggestions`.

## Add it

```bash
npx github:RandomKid24/befui add voice-thread
```

```tsx
import { VoiceThread } from '@/components/ui/voice-thread';
```

The file lands in `src/components/ui/voice-thread.tsx`.

## Props

### VoiceThread
A voice assistant drawn as one glowing line. It follows `level` (0 to 1) while listening or speaking, curls into loops while thinking, and gathers the loops at `done` (0 to 1) while it works through a job. It brings its own dark background, because the glow needs one.

- `state`: `'idle' | 'listening' | 'speaking' | 'thinking' | 'progress'`, default `'idle'`
- `level`: `number`, default `0`
- `done`: `number`, default `0`
- `label`: `string`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { Segmented } from '@/components/ui/segmented';
import { VoiceThread, type VoiceThreadState } from '@/components/ui/voice-thread';

export default function VoiceThreadDemo() {
  const [state, setState] = React.useState<VoiceThreadState>('thinking');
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
      <VoiceThread state={state} level={level} done={done} />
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

- HTML and htmx: `<bef-voice-thread>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/voice-thread.json

Source: https://befui.vercel.app/r/voice-thread.json (`files[0].content`).

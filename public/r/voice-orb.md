# Voice orb (`voice-orb`)

> A voice assistant as a ball of coloured liquid in glass: it ripples with the voice, stirs into a whirl while thinking and fills up as a job runs. Four colour sets, or your own.

Group: AI. See it work: https://befui.vercel.app/components/voice-orb

## When to use it

- AI features. Others for this job: `voice-ribbon`, `ai-chat`, `ai-message`, `prompt-input`, `prompt-suggestions`.

## Add it

```bash
npx github:RandomKid24/befui add voice-orb
```

```tsx
import { VoiceShader, VoiceOrb, voiceOrbPalettes } from '@/components/ui/voice-orb';
```

The file lands in `src/components/ui/voice-orb.tsx`.

## Props

### VoiceShader
What Voice orb and Voice ribbon are drawn on. It eases every value, pauses out of view and stands still for people who ask for less motion. `fallback` is shown where WebGL is missing.

- `state`: `'idle' | 'listening' | 'speaking' | 'thinking' | 'progress'`, default `'idle'`
- `level`: `number`, default `0`. How loud the voice is, 0 to 1. Used while listening and speaking
- `done`: `number`, default `0`. How much of the job is done, 0 to 1. Used in progress
- `palette`: `VoiceOrbPalette | VoiceOrbColors`, default `'aurora'`. A named colour set, or your own four hex colours like `#5b4bff`
- `label`: `string`. What a screen reader says. Defaults to the state
- `className`: `string`
- `fragment` (required): `string`. A GLSL fragment shader
- `fallback` (required): `(colors: VoiceOrbColors) => React.ReactNode`. Draws the still version from the four colours

### VoiceOrb
A voice assistant as a ball of coloured liquid in glass. It swells and ripples with `level` (0 to 1), stirs into a whirl while thinking, and fills up like a glass with `done` (0 to 1). See-through around the edge, so it sits on any background. Pick a `palette` or pass four hex colours.

- `state`: `'idle' | 'listening' | 'speaking' | 'thinking' | 'progress'`
- `level`: `number`. How loud the voice is, 0 to 1. Used while listening and speaking
- `done`: `number`. How much of the job is done, 0 to 1. Used in progress
- `palette`: `VoiceOrbPalette | VoiceOrbColors`. A named colour set, or your own four hex colours like `#5b4bff`
- `label`: `string`. What a screen reader says. Defaults to the state
- `className`: `string`

## Types

```ts
type VoiceOrbPalette = keyof typeof voiceOrbPalettes;

type VoiceOrbColors = [string, string, string, string];
```

## Example

```tsx
import * as React from 'react';
import { Segmented } from '@/components/ui/segmented';
import { VoiceOrb, voiceOrbPalettes, type VoiceOrbPalette, type VoiceOrbState } from '@/components/ui/voice-orb';

const LINES: Record<VoiceOrbState, string> = {
  idle: 'Hi Maya, what can I do?',
  listening: 'Move my 3 pm with Sam to Friday',
  speaking: 'Sam is free on Friday at 11. Shall I move it?',
  thinking: 'Looking at both calendars',
  progress: 'Moving the meeting',
};

export default function VoiceOrbDemo() {
  const [state, setState] = React.useState<VoiceOrbState>('speaking');
  const [palette, setPalette] = React.useState<VoiceOrbPalette>('aurora');
  const [level, setLevel] = React.useState(0.5);
  const [done, setDone] = React.useState(0);

  // Made-up speech and progress. In your app, pass the real loudness and the real share of the job that is done.
  React.useEffect(() => {
    if (state === 'idle' || state === 'thinking') return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const started = performance.now();
    const timer = setInterval(() => {
      const t = (performance.now() - started) / 1000;
      setLevel(still ? 0.5 : Math.max(0, 0.45 + 0.4 * Math.sin(t * 7) * Math.sin(t * 1.9) + 0.15 * Math.sin(t * 13)));
      setDone(Math.min(1, (t / 7) % 1.2));
    }, 50);
    return () => { clearInterval(timer); setDone(0); };
  }, [state]);

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-3">
      <VoiceOrb state={state} level={level} done={done} palette={palette} />
      <p className="text-center text-base font-medium">{LINES[state]}{state === 'progress' && <span className="tabular-nums text-muted-foreground"> {Math.round(done * 100)}%</span>}</p>
      <div className="flex gap-1" role="group" aria-label="Colours">
        {(Object.keys(voiceOrbPalettes) as VoiceOrbPalette[]).map((name) => (
          <button key={name} type="button" aria-label={name} title={name} aria-pressed={palette === name} onClick={() => setPalette(name)} className="grid size-10 place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring aria-pressed:ring-2 aria-pressed:ring-foreground">
            <span className="size-6 rounded-full" style={{ background: `conic-gradient(${[...voiceOrbPalettes[name], voiceOrbPalettes[name][0]].join(', ')})` }} />
          </button>
        ))}
      </div>
      <Segmented
        value={state}
        onValueChange={setState}
        options={[{ value: 'idle', label: 'Idle' }, { value: 'listening', label: 'Listen' }, { value: 'speaking', label: 'Speak' }, { value: 'thinking', label: 'Think' }, { value: 'progress', label: 'Progress' }]}
      />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-voice-shader>`, `<bef-voice-orb>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/voice-orb.json

Source: https://befui.vercel.app/r/voice-orb.json (`files[0].content`).

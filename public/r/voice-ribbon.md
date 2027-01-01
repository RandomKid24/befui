# Voice ribbon (`voice-ribbon`)

> A voice assistant as a wide band of coloured silk: it billows with the voice, winds into a tight twist while thinking and rolls out from start to finish as a job runs.

Group: AI. See it work: https://befui.vercel.app/components/voice-ribbon

## When to use it

- AI features. Others for this job: `ai-chat`, `ai-message`, `prompt-input`, `prompt-suggestions`, `streaming-text`.

## Add it

```bash
npx github:RandomKid24/befui add voice-ribbon
```

```tsx
import { VoiceRibbon } from '@/components/ui/voice-ribbon';
```

The file lands in `src/components/ui/voice-ribbon.tsx`. It comes with: [voice-orb](https://befui.vercel.app/r/voice-orb.md).

## Props

### VoiceRibbon
A voice assistant as a wide band of coloured silk. It billows with `level` (0 to 1), winds into a tight twist while thinking, and rolls out from start to finish with `done` (0 to 1). See-through around the silk, so it sits on any background. Takes the same palettes as Voice orb.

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
import { voiceOrbPalettes, type VoiceOrbPalette, type VoiceOrbState } from '@/components/ui/voice-orb';
import { VoiceRibbon } from '@/components/ui/voice-ribbon';

const LINES: Record<VoiceOrbState, string> = {
  idle: 'Good morning. Ready when you are',
  listening: 'Read me the news while I make coffee',
  speaking: 'Three stories this morning. First, the trains',
  thinking: 'Picking the stories you follow',
  progress: 'Saving them for the drive',
};

export default function VoiceRibbonDemo() {
  const [state, setState] = React.useState<VoiceOrbState>('speaking');
  const [palette, setPalette] = React.useState<VoiceOrbPalette>('sunset');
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
    <div className="flex w-full max-w-xl flex-col items-center gap-3">
      <VoiceRibbon state={state} level={level} done={done} palette={palette} />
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

- HTML and htmx: `<bef-voice-ribbon>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/voice-ribbon.json

Source: https://befui.vercel.app/r/voice-ribbon.json (`files[0].content`).

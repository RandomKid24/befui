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

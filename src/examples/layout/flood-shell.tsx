import * as React from 'react';
import { Button } from '@/components/ui/button';
import { FloodShell } from '@/components/ui/flood-shell';

const steps = [['Tank', 0.34], ['Garden', 0.58], ['Pool', 0.86]] as const;

export default function FloodShellDemo() {
  const [at, setAt] = React.useState(1), [name, value] = steps[at]!;
  return (
    <FloodShell className="h-[30rem] w-full rounded-[2rem]" value={value} brand={<span className="text-sm font-semibold">Rain water</span>}
      dock={<div className="flex w-fit gap-1 rounded-full bg-background p-1.5 shadow-lg">{steps.map(([s], i) => <Button key={s} size="sm" shape="pill" variant={i === at ? 'primary' : 'ghost'} aria-pressed={i === at} onClick={() => setAt(i)}>{s}</Button>)}</div>}>
      <div className="grid size-full place-items-center"><p className="text-center text-[min(34cqw,56cqh)] font-semibold leading-none tracking-[-0.07em]">{Math.round(value * 100)}%<span className="block text-xl tracking-tight">{name} is filled</span></p></div>
    </FloodShell>
  );
}

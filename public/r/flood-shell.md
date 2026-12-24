# Flood shell (`flood-shell`)

> An app frame where the whole page is the progress bar. Colour fills it from the side up to your value, and text changes colour exactly at the edge, even inside a letter. Your bar and your controls float on top. Flood does the same for a small tile.

Group: Layout. See it work: https://befui.vercel.app/components/flood-shell

## When to use it

- App frame: sidebar, top bar and page (the page is the progress bar). Others for this job: `block:admin-shell` (plain), `block:top-nav-layout` (plain, no sidebar), `app-shell`, `cutout-shell` (dark sidebar, the page is cut out of the frame), `block:sales-home` (a finished screen on it).

## Add it

```bash
npx github:RandomKid24/befui add flood-shell
```

```tsx
import { Flood, FloodShell } from '@/components/ui/flood-shell';
```

The file lands in `src/components/ui/flood-shell.tsx`.

## Props

### Flood
A surface that fills with colour from the start side up to `value` (0 to 1). What is on it changes colour exactly at the edge, even in the middle of a letter. The children are drawn twice, once dry and once under water, so give them no buttons, fields or ids, and let them take the text colour they stand on.

- `value` (required): `number`
- `under`: `React.ReactNode`
- `children` (required): `React.ReactNode`
- `className`: `string`
- `wet`: `string`, default `WET`

### FloodShell
The whole page is the progress bar. Give it a height. Your bar floats at the top, your controls stand in the dock at the bottom, and the flood runs behind both.

- `value` (required): `number`
- `under`: `React.ReactNode`
- `brand` (required): `React.ReactNode`
- `actions`: `React.ReactNode`
- `dock`: `React.ReactNode`
- `children` (required): `React.ReactNode`. Drawn twice, see Flood

Also takes <div> attributes without children.

## Example

```tsx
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
```

Source: https://befui.vercel.app/r/flood-shell.json (`files[0].content`).

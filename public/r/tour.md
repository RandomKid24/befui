# Tour (`tour`)

> Spotlight a part of the page and step through it with a card, for product walkthroughs.

Group: Overlays. See it work: https://befui.vercel.app/#/components/tour

## When to use it

- Guide a new user (spotlight steps). Others for this job: `coachmark` (one hint), `onboarding-checklist`, `onboarding-carousel` (mobile).

## Add it

```bash
npx github:RandomKid24/befui add tour
```

```tsx
import { Tour } from '@/components/ui/tour';
```

The file lands in `src/components/ui/tour.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [popover](https://befui.vercel.app/r/popover.md).

## Props

### Tour
Spotlights parts of the real page one step at a time, with a card anchored to each. Arrow keys step, Escape closes.

- `steps` (required): `TourStep[]`
- `open` (required): `boolean`
- `onOpenChange` (required): `(open: boolean) => void`
- `onFinish`: `() => void`. Called when the last step's Done button is pressed (not on Skip or Escape)

## Types

```ts
interface TourStep {
  /** A CSS selector or a ref to the element to spotlight. Steps whose element is not on the page are skipped. */
  target: string | React.RefObject<HTMLElement | null>;
  title: string;
  body?: React.ReactNode;
  side?: 'top' | 'right' | 'bottom' | 'left';
}
```

## Example

```tsx
import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tour, type TourStep } from '@/components/ui/tour';

export default function TourDemo() {
  const [open, setOpen] = React.useState(false);
  const search = React.useRef<HTMLDivElement>(null);
  const create = React.useRef<HTMLButtonElement>(null);
  const activity = React.useRef<HTMLDivElement>(null);

  const steps: TourStep[] = [
    { target: search, title: 'Search everything', body: 'Find people, files and settings from one box.' },
    { target: create, title: 'Create something', body: 'Start a project, invite a teammate or upload a file.' },
    { target: activity, title: 'Stay in the loop', body: 'Everything your team does shows up here.', side: 'top' },
  ];

  return (
    <div className="w-full max-w-md space-y-4">
      <div className="flex items-center gap-2">
        <div ref={search} className="flex-1"><Input aria-label="Search" placeholder="Search" /></div>
        <Button ref={create} variant="outline">New project</Button>
      </div>
      <div ref={activity} className="rounded-lg border p-4 text-sm text-muted-foreground">Ada commented on Roadmap · 2 minutes ago</div>
      <Button variant="soft" onClick={() => setOpen(true)}>Take the tour</Button>
      <Tour steps={steps} open={open} onOpenChange={setOpen} />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-tour>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/tour.json

Source: https://befui.vercel.app/r/tour.json (`files[0].content`).

# Onboarding checklist (`onboarding-checklist`)

> Getting-started card with a progress bar, tick-off items, short help text and actions. Collapsible.

Group: Planning. See it work: https://befui.vercel.app/#/components/onboarding-checklist

## When to use it

- Guide a new user. Others for this job: `onboarding-carousel` (mobile), `tour` (spotlight steps), `coachmark` (one hint).

## Add it

```bash
npx github:RandomKid24/befui add onboarding-checklist
```

```tsx
import { OnboardingChecklist } from '@/components/ui/onboarding-checklist';
```

The file lands in `src/components/ui/onboarding-checklist.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md), [progress](https://befui.vercel.app/r/progress.md).

## Props

### OnboardingChecklist
Getting-started card: progress bar, tick-off items with a short description and an action, collapsible. Controlled by `onToggle`.

- `title`: `string`, default `'Get started'`
- `items` (required): `ChecklistItem[]`
- `onToggle` (required): `(id: string, done: boolean) => void`
- `className`: `string`

## Types

```ts
interface ChecklistItem {
  id: string;
  title: string;
  description?: string;
  done: boolean;
  /** Button or link shown while the item is open. */
  action?: React.ReactNode;
}
```

## Example

```tsx
import * as React from 'react';
import { Button } from '@/components/ui/button';
import { OnboardingChecklist, type ChecklistItem } from '@/components/ui/onboarding-checklist';

export default function OnboardingChecklistDemo() {
  const [items, setItems] = React.useState<ChecklistItem[]>([
    { id: 'profile', title: 'Complete your profile', done: true },
    { id: 'team', title: 'Invite your team', description: 'Add colleagues by email so they can see shared reports.', done: false, action: <Button size="xs">Invite people</Button> },
    { id: 'data', title: 'Import employees', description: 'Upload a CSV or connect your payroll tool.', done: false, action: <Button size="xs" variant="outline">Upload CSV</Button> },
    { id: 'leave', title: 'Set up leave policies', done: false },
  ]);
  return <OnboardingChecklist items={items} onToggle={(id, done) => setItems((l) => l.map((i) => (i.id === id ? { ...i, done } : i)))} />;
}
```

## Without React

- HTML and htmx: `<bef-onboarding-checklist>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/onboarding-checklist.json
- Flutter: `BefChecklistItem`, `BefOnboardingChecklist`, added with `npx github:RandomKid24/befui add onboarding-checklist --flutter`

Source: https://befui.vercel.app/r/onboarding-checklist.json (`files[0].content`).

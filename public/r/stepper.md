# Stepper (`stepper`)

> Horizontal steps for multi-step forms and onboarding.

Group: Navigation. See it work: https://befui.vercel.app/#/components/stepper

## When to use it

- Whole forms. Others for this job: `schema-form` (from a description), `form-wizard` (in steps), `login-pass` (sign-in screen), `nps-survey`.

## Add it

```bash
npx github:RandomKid24/befui add stepper
```

```tsx
import { Stepper } from '@/components/ui/stepper';
```

The file lands in `src/components/ui/stepper.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### Stepper
Horizontal progress steps. `current` is the zero-based active step.

- `steps` (required): `{ title: string; description?: string }[]`
- `current` (required): `number`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Stepper } from '@/components/ui/stepper';

const steps = [{ title: 'Details', description: 'Basics' }, { title: 'Role', description: 'Team & level' }, { title: 'Documents' }, { title: 'Review' }];

export default function StepperDemo() {
  const [current, setCurrent] = React.useState(1);
  return (
    <div className="grid w-full max-w-xl gap-6">
      <Stepper steps={steps} current={current} />
      <div className="flex gap-2">
        <Button size="sm" variant="outline" disabled={current === 0} onClick={() => setCurrent((c) => c - 1)}>Back</Button>
        <Button size="sm" disabled={current === steps.length} onClick={() => setCurrent((c) => c + 1)}>Next</Button>
      </div>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-stepper>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/stepper.json
- Flutter: `BefStep`, `BefStepper`, added with `npx github:RandomKid24/befui add stepper --flutter`

Source: https://befui.vercel.app/r/stepper.json (`files[0].content`).

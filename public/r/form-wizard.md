# Form wizard (`form-wizard`)

> A form split into steps: stepper on top, one step at a time, Back and Next with per-step validation.

Group: Inputs. See it work: https://befui.vercel.app/components/form-wizard

## When to use it

- Whole forms (in steps). Others for this job: `login-pass` (sign-in screen), `nps-survey`, `stepper`, `schema-form` (from a description).

## Add it

```bash
npx github:RandomKid24/befui add form-wizard
```

```tsx
import { FormWizard } from '@/components/ui/form-wizard';
```

The file lands in `src/components/ui/form-wizard.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [stepper](https://befui.vercel.app/r/stepper.md).

## Props

### FormWizard
A form split into steps: a stepper on top, one step's fields at a time, Back and Next below. Each step can `validate` before it lets you move on. Your fields keep their own state, so keep it in the parent (or one `<form>`) and the values survive going back.

- `steps` (required): `WizardStep[]`
- `onFinish` (required): `() => void`
- `finishLabel`: `string`, default `'Finish'`
- `className`: `string`

## Types

```ts
interface WizardStep {
  title: string;
  description?: string;
  content: React.ReactNode;
  /** Return true to let the user move on, or a message to show instead. Runs on Next and Finish. */
  validate?: () => true | string;
}
```

## Example

```tsx
import * as React from 'react';
import { FormWizard } from '@/components/ui/form-wizard';
import { Input } from '@/components/ui/input';
import { Field } from '@/components/ui/label';
import { toast } from '@/components/ui/toast';

/** Three steps. The first will not let you on until the name is filled in. */
export default function FormWizardDemo() {
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  return (
    <FormWizard
      className="w-[32rem] max-w-full"
      finishLabel="Create account"
      onFinish={() => toast.success('Account created', name)}
      steps={[
        { title: 'You', description: 'Who are you', validate: () => (name.trim() ? true : 'Enter your name to continue.'), content: <Field label="Full name" hint="As it stands on your papers."><Input autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} /></Field> },
        { title: 'Contact', description: 'How to reach you', content: <Field label="Work email" hint="We send the link to sign in here."><Input type="email" placeholder="you@company.com" value={email} onChange={(e) => setEmail(e.target.value)} /></Field> },
        { title: 'Review', content: <p className="text-sm text-muted-foreground">Creating an account for <b className="text-foreground">{name || '…'}</b>{email ? <> ({email})</> : null}.</p> },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-form-wizard>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/form-wizard.json

Source: https://befui.vercel.app/r/form-wizard.json (`files[0].content`).

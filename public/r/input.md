# Input (`input`)

> Text input and textarea with icon, trailing slot, and invalid state.

Group: Inputs. See it work: https://befui.vercel.app/#/components/input

## When to use it

- Type something. Others for this job: `autosize-textarea`, `input-group` (https:// or .com attached), `currency-input`, `number-stepper`, `phone-input`.

## Add it

```bash
npx github:RandomKid24/befui add input
```

```tsx
import { Input, Textarea } from '@/components/ui/input';
```

The file lands in `src/components/ui/input.tsx`. It comes with: [spinner](https://befui.vercel.app/r/spinner.md).

## Props

### Input

- `leftIcon`: `React.ReactNode`
- `rightSlot`: `React.ReactNode`
- `loading`: `boolean`. Shows a spinner in the right slot and sets aria-busy. Typing stays possible

Also takes <input> attributes.

### Textarea

Takes <textarea> attributes.

## Example

```tsx
import { MailIcon, SearchIcon } from '@/components/ui/icons';
import { Field } from '@/components/ui/label';
import { Input, Textarea } from '@/components/ui/input';
import { Kbd } from '@/components/ui/kbd';

export default function InputDemo() {
  return (
    <div className="grid w-full max-w-sm gap-4">
      <Field label="Full name" htmlFor="name" required hint="As it appears on the offer letter.">
        <Input id="name" placeholder="Aarav Mehta" />
      </Field>
      <Field label="Work email" htmlFor="email">
        <Input id="email" type="email" leftIcon={<MailIcon />} placeholder="you@company.com" />
      </Field>
      <Field label="Employee ID" htmlFor="eid" error="This ID is already taken.">
        <Input id="eid" defaultValue="EMP-0042" aria-invalid />
      </Field>
      <Input leftIcon={<SearchIcon />} rightSlot={<Kbd>/</Kbd>} placeholder="Search..." />
      <Field label="Notes" htmlFor="notes">
        <Textarea id="notes" placeholder="Anything the approver should know" />
      </Field>
      <Input disabled placeholder="Disabled" />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-input>`, `<bef-textarea>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/input.json
- Flutter: `BefInput`, added with `npx github:RandomKid24/befui add input --flutter`

Source: https://befui.vercel.app/r/input.json (`files[0].content`).

# Schema form (`schema-form`)

> Build a form from a description: text, email, number, date, select, textarea and checkbox fields, validation, and optional multi-step wizard with a stepper.

Group: Inputs. See it work: https://befui.vercel.app/#/components/schema-form

## When to use it

- Whole forms (from a description). Others for this job: `form-wizard` (in steps), `login-pass` (sign-in screen), `nps-survey`, `stepper`.

## Add it

```bash
npx github:RandomKid24/befui add schema-form
```

```tsx
import { SchemaForm } from '@/components/ui/schema-form';
```

The file lands in `src/components/ui/schema-form.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [checkbox](https://befui.vercel.app/r/checkbox.md), [input](https://befui.vercel.app/r/input.md), [label](https://befui.vercel.app/r/label.md), [select](https://befui.vercel.app/r/select.md), [stepper](https://befui.vercel.app/r/stepper.md).

## Props

### SchemaForm
Builds a form from a description. Pass `steps` (one step = single form, several = wizard with a stepper, Back and Next). Each step validates before moving on; `onSubmit` gets all values at the end. Add your own rules per field with `validate`.

- `steps` (required): `FormStep[]`
- `onSubmit` (required): `(values: FormValues) => void | Promise<void>`
- `initial`: `FormValues`, default `{}`
- `submitLabel`: `string`, default `'Submit'`
- `className`: `string`

## Types

```ts
interface FormStep {
  title: string;
  description?: string;
  fields: FormField[];
}

interface FormField {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'number' | 'tel' | 'date' | 'textarea' | 'select' | 'checkbox';
  options?: { value: string; label: string }[];
  placeholder?: string;
  hint?: string;
  required?: boolean;
  /** Return an error message, or nothing when the value is fine. Runs on top of required and email checks. */
  validate?: (value: string | boolean, all: FormValues) => string | undefined;
  /** Half width on wide screens. */
  half?: boolean;
}

type FormValues = Record<string, string | boolean>;
```

## Example

```tsx
import { SchemaForm, type FormStep } from '@/components/ui/schema-form';
import { toast } from '@/components/ui/toast';

const steps: FormStep[] = [
  {
    title: 'Personal',
    description: 'Basic details for the employee record.',
    fields: [
      { name: 'first', label: 'First name', required: true, half: true },
      { name: 'last', label: 'Last name', required: true, half: true },
      { name: 'email', label: 'Work email', type: 'email', required: true, placeholder: 'name@company.com' },
      { name: 'phone', label: 'Phone', type: 'tel', half: true, validate: (v) => (v && !/^\d{10}$/.test(String(v)) ? 'Use 10 digits.' : undefined) },
      { name: 'dob', label: 'Date of birth', type: 'date', half: true },
    ],
  },
  {
    title: 'Job',
    description: 'Where they sit and what they do.',
    fields: [
      { name: 'dept', label: 'Department', type: 'select', required: true, half: true, options: [{ value: 'eng', label: 'Engineering' }, { value: 'design', label: 'Design' }, { value: 'sales', label: 'Sales' }] },
      { name: 'salary', label: 'Annual salary (₹)', type: 'number', half: true },
      { name: 'notes', label: 'Notes for HR', type: 'textarea', hint: 'Visible to the People team only.' },
    ],
  },
  { title: 'Confirm', fields: [{ name: 'ok', label: 'I confirm these details are correct', type: 'checkbox', required: true }] },
];

export default function SchemaFormDemo() {
  return <SchemaForm steps={steps} submitLabel="Create employee" onSubmit={async (v) => { await new Promise((r) => setTimeout(r, 700)); toast.success('Employee created', `${v.first} ${v.last}`); }} />;
}
```

## Without React

- HTML and htmx: `<bef-schema-form>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/schema-form.json

Source: https://befui.vercel.app/r/schema-form.json (`files[0].content`).

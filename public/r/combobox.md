# Combobox (`combobox`)

> Searchable select, single or multiple, with descriptions under each option.

Group: Inputs. See it work: https://befui.vercel.app/#/components/combobox

## When to use it

- Pick a value (searchable, one or many). Others for this job: `autocomplete` (suggests as you type), `radio-group`, `segmented` (2 to 5 views), `chip`, `checkbox`.

## Add it

```bash
npx github:RandomKid24/befui add combobox
```

```tsx
import { Combobox, MultiCombobox } from '@/components/ui/combobox';
```

The file lands in `src/components/ui/combobox.tsx`. It comes with: [badge](https://befui.vercel.app/r/badge.md), [command](https://befui.vercel.app/r/command.md), [icons](https://befui.vercel.app/r/icons.md), [popover](https://befui.vercel.app/r/popover.md).

## Props

### Combobox
Searchable single select. Clicking the selected option clears it.

- `options` (required): `ComboboxOption[]`
- `placeholder`: `string`, default `'Select...'`
- `searchPlaceholder`: `string`
- `emptyText`: `string`
- `disabled`: `boolean`
- `invalid`: `boolean`. Marks the field invalid (aria-invalid) and draws the error border
- `className`: `string`
- `id`: `string`
- `value`: `string`
- `onValueChange`: `(value: string | undefined) => void`

### MultiCombobox
Searchable multi select. The list stays open so you can pick several.

- `options` (required): `ComboboxOption[]`
- `placeholder`: `string`, default `'Select...'`
- `searchPlaceholder`: `string`
- `emptyText`: `string`
- `disabled`: `boolean`
- `invalid`: `boolean`. Marks the field invalid (aria-invalid) and draws the error border
- `className`: `string`
- `id`: `string`
- `value` (required): `string[]`
- `onValueChange` (required): `(value: string[]) => void`
- `maxBadges`: `number`, default `2`
- `onCreate`: `(label: string) => void`

## Types

```ts
interface ComboboxOption {
  value: string;
  label: string;
  /** Small text under the label. Also searchable. */
  description?: string;
}
```

## Example

```tsx
import * as React from 'react';
import { Combobox, MultiCombobox, type ComboboxOption } from '@/components/ui/combobox';
import { Field } from '@/components/ui/label';

const seed: ComboboxOption[] = [
  { value: 'aarav', label: 'Aarav Mehta', description: 'Engineering Manager' },
  { value: 'diya', label: 'Diya Rao', description: 'Product Designer' },
  { value: 'kabir', label: 'Kabir Shah', description: 'Account Executive' },
  { value: 'meera', label: 'Meera Iyer', description: 'HR Business Partner' },
  { value: 'rohan', label: 'Rohan Das', description: 'Backend Engineer' },
  { value: 'isha', label: 'Isha Nair', description: 'Marketing Lead' },
];

export default function ComboboxDemo() {
  const [people, setPeople] = React.useState(seed);
  const [approver, setApprover] = React.useState<string>();
  const [watchers, setWatchers] = React.useState<string[]>(['diya']);
  return (
    <div className="grid w-full max-w-xs gap-4">
      <Field label="Approver" htmlFor="appr">
        <Combobox id="appr" options={people} value={approver} onValueChange={setApprover} placeholder="Choose a person" searchPlaceholder="Search people..." />
      </Field>
      <Field label="Notify" htmlFor="notify" hint="Pick as many as you like, or type a new name and choose Create.">
        <MultiCombobox id="notify" options={people} value={watchers} onValueChange={setWatchers} placeholder="Add people" onCreate={(label) => { const value = label.toLowerCase().replace(/\s+/g, '-'); setPeople((p) => [...p, { value, label }]); setWatchers((w) => [...w, value]); }} />
      </Field>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-combobox>`, `<bef-multi-combobox>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/combobox.json

Source: https://befui.vercel.app/r/combobox.json (`files[0].content`).

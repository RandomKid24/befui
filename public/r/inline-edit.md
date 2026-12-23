# Inline edit (`inline-edit`)

> Text that becomes a field on click. Enter saves, Escape cancels.

Group: Inputs. See it work: https://befui.vercel.app/#/components/inline-edit

## When to use it

- Type something. Others for this job: `rich-text-editor`, `coupon-input`, `shortcut-recorder`, `signature-field`, `signature-pad`.

## Add it

```bash
npx github:RandomKid24/befui add inline-edit
```

```tsx
import { InlineEdit } from '@/components/ui/inline-edit';
```

The file lands in `src/components/ui/inline-edit.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### InlineEdit
Text that turns into a field when clicked. Enter or blur saves, Escape cancels.

- `value` (required): `string`
- `onSave` (required): `(v: string) => void`
- `placeholder`: `string`, default `'Click to edit'`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { InlineEdit } from '@/components/ui/inline-edit';

export default function InlineEditDemo() {
  const [name, setName] = React.useState('Q4 hiring plan');
  return <div className="w-64"><InlineEdit value={name} onSave={setName} /></div>;
}
```

## Without React

- HTML and htmx: `<bef-inline-edit>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/inline-edit.json
- Flutter: `BefInlineEdit`, added with `npx github:RandomKid24/befui add inline-edit --flutter`

Source: https://befui.vercel.app/r/inline-edit.json (`files[0].content`).

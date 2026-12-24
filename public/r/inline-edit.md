# Inline edit (`inline-edit`)

> Text that becomes a field on click. Enter saves, Escape cancels.

Group: Inputs. See it work: https://befui.vercel.app/components/inline-edit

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
- `label`: `string`. What it is, for screen readers, such as "Project name"
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { InlineEdit } from '@/components/ui/inline-edit';

export default function InlineEditDemo() {
  const [plan, setPlan] = React.useState({ Name: 'Q4 hiring plan', Owner: 'Diya Rao', Budget: '₹18,00,000', Note: '' });
  return (
    <dl className="w-full max-w-md divide-y rounded-lg border bg-card">
      {Object.entries(plan).map(([label, value]) => (
        <div key={label} className="flex items-center gap-4 px-4 py-2">
          <dt className="w-20 shrink-0 text-[13px] text-muted-foreground">{label}</dt>
          <dd className="min-w-0 flex-1"><InlineEdit label={label} value={value} placeholder="Add a note" onSave={(v) => setPlan({ ...plan, [label]: v })} /></dd>
        </div>
      ))}
    </dl>
  );
}
```

## Without React

- HTML and htmx: `<bef-inline-edit>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/inline-edit.json
- Flutter: `BefInlineEdit`, added with `npx github:RandomKid24/befui add inline-edit --flutter`

Source: https://befui.vercel.app/r/inline-edit.json (`files[0].content`).

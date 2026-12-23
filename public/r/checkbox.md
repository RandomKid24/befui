# Checkbox (`checkbox`)

> Checked, unchecked and indeterminate. Works for select-all rows.

Group: Inputs. See it work: https://befui.vercel.app/#/components/checkbox

## When to use it

- Pick a value. Others for this job: `switch`, `toggle`, `toggle-group`, `button-group`, `slider`.

## Add it

```bash
npx github:RandomKid24/befui add checkbox
```

```tsx
import { Checkbox } from '@/components/ui/checkbox';
```

The file lands in `src/components/ui/checkbox.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md). npm packages: `@radix-ui/react-checkbox`.

## Props

### Checkbox

- `checked`: `boolean | 'indeterminate'`
- `defaultChecked`: `boolean | 'indeterminate'`
- `required`: `boolean`
- `onCheckedChange`: `(checked: CheckedState) => void`

Also takes <button> attributes.

## Example

```tsx
import * as React from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

export default function CheckboxDemo() {
  const [items, setItems] = React.useState({ email: true, sms: false, push: false });
  const all = Object.values(items).every(Boolean);
  const some = Object.values(items).some(Boolean);
  return (
    <div className="grid gap-3">
      <div className="flex items-center gap-2.5">
        <Checkbox
          id="all"
          checked={all ? true : some ? 'indeterminate' : false}
          onCheckedChange={(v) => setItems({ email: !!v, sms: !!v, push: !!v })}
        />
        <Label htmlFor="all" className="font-semibold">Notify me by</Label>
      </div>
      {(Object.keys(items) as (keyof typeof items)[]).map((k) => (
        <div key={k} className="ml-6 flex items-center gap-2.5">
          <Checkbox id={k} checked={items[k]} onCheckedChange={(v) => setItems({ ...items, [k]: !!v })} />
          <Label htmlFor={k} className="font-normal capitalize">{k}</Label>
        </div>
      ))}
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-checkbox>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/checkbox.json
- Flutter: `BefCheckbox`, added with `npx github:RandomKid24/befui add checkbox --flutter`

Source: https://befui.vercel.app/r/checkbox.json (`files[0].content`).

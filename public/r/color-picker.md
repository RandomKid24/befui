# Color picker (`color-picker`)

> Swatches, hex field and the native picker. Always returns a six-digit hex.

Group: Inputs. See it work: https://befui.vercel.app/#/components/color-picker

## When to use it

- Pick a value. Others for this job: `gradient-picker`, `rating`, `model-picker`, `select`, `combobox` (searchable, one or many).

## Add it

```bash
npx github:RandomKid24/befui add color-picker
```

```tsx
import { ColorPicker } from '@/components/ui/color-picker';
```

The file lands in `src/components/ui/color-picker.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### ColorPicker
Swatches plus a hex field and the browser's native picker. Value is always a 6-digit hex string.

- `value` (required): `string`
- `onValueChange` (required): `(hex: string) => void`
- `swatches`: `string[]`, default `DEFAULT`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { ColorPicker } from '@/components/ui/color-picker';

export default function ColorPickerDemo() {
  const [c, setC] = React.useState('#2563eb');
  return (
    <div className="flex items-start gap-8">
      <ColorPicker value={c} onValueChange={setC} />
      <div className="grid h-24 w-32 place-items-center rounded-xl text-sm font-medium text-white transition-colors duration-300" style={{ background: c }}>Preview</div>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-color-picker>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/color-picker.json
- Flutter: `BefColorPicker`, added with `npx github:RandomKid24/befui add color-picker --flutter`

Source: https://befui.vercel.app/r/color-picker.json (`files[0].content`).

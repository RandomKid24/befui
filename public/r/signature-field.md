# Signature field (`signature-field`)

> A signature box that lets people draw it or type their name in a script font. Both give one PNG data URL.

Group: Inputs. See it work: https://befui.vercel.app/#/components/signature-field

## When to use it

- Type something. Others for this job: `signature-pad`, `label` (Field: label, hint and error), `input`, `autosize-textarea`, `input-group` (https:// or .com attached).

## Add it

```bash
npx github:RandomKid24/befui add signature-field
```

```tsx
import { SignatureField } from '@/components/ui/signature-field';
```

The file lands in `src/components/ui/signature-field.tsx`. It comes with: [input](https://befui.vercel.app/r/input.md), [signature-pad](https://befui.vercel.app/r/signature-pad.md).

## Props

### SignatureField
A signature box that lets people sign either way: draw it with a mouse, finger or pen, or type their name and get it in a script font. `onChange` gets a PNG data URL for both, or null when empty, so you store one kind of value.

- `onChange`: `(dataUrl: string | null) => void`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { SignatureField } from '@/components/ui/signature-field';

export default function SignatureFieldDemo() {
  const [png, setPng] = React.useState<string | null>(null);
  return (
    <div className="grid w-96 max-w-full gap-2">
      <SignatureField onChange={setPng} />
      <p className="text-xs text-muted-foreground">{png ? `Captured a ${Math.round(png.length / 1024)} KB PNG.` : 'Nothing signed yet.'}</p>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-signature-field>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/signature-field.json

Source: https://befui.vercel.app/r/signature-field.json (`files[0].content`).

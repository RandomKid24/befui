# Signature pad (`signature-pad`)

> Draw-your-signature canvas for mouse, touch and pen. Sharp on retina screens, exports a PNG.

Group: Inputs. See it work: https://befui.vercel.app/#/components/signature-pad

## When to use it

- Type something. Others for this job: `label` (Field: label, hint and error), `input`, `autosize-textarea`, `input-group` (https:// or .com attached), `currency-input`.

## Add it

```bash
npx github:RandomKid24/befui add signature-pad
```

```tsx
import { SignaturePad } from '@/components/ui/signature-pad';
```

The file lands in `src/components/ui/signature-pad.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md).

## Props

### SignaturePad
Draw-your-signature canvas. Mouse, touch and pen. `onChange` gets a PNG data URL, or null after Clear.

- `onChange`: `(dataUrl: string | null) => void`
- `height`: `number`, default `160`
- `label`: `string`, default `'Sign here'`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { SignaturePad } from '@/components/ui/signature-pad';

export default function SignaturePadDemo() {
  const [png, setPng] = React.useState<string | null>(null);
  return (
    <div className="grid w-full max-w-md gap-3">
      <SignaturePad onChange={setPng} />
      <p className="text-xs text-muted-foreground">{png ? `Captured, ${Math.round(png.length / 1024)} KB PNG.` : 'Nothing signed yet.'}</p>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-signature-pad>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/signature-pad.json
- Flutter: `BefSignaturePad`, added with `npx github:RandomKid24/befui add signature-pad --flutter`

Source: https://befui.vercel.app/r/signature-pad.json (`files[0].content`).

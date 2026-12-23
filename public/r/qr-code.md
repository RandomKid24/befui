# QR code (`qr-code`)

> A QR code the component draws itself, with no library or service. Four strengths of error correction, room for a mark in the middle, and always dark on white so scanners can read it.

Group: Display. See it work: https://befui.vercel.app/#/components/qr-code

## When to use it

- Group content (drawn in the page, no service). Others for this job: `card`, `accordion`, `collapsible`, `description-list` (label and value pairs), `separator`.

## Add it

```bash
npx github:RandomKid24/befui add qr-code
```

```tsx
import { QrCode, qrMatrix } from '@/components/ui/qr-code';
```

The file lands in `src/components/ui/qr-code.tsx`.

## Props

### QrCode
A QR code drawn as one SVG path, made in the browser with no service and no library. It stays dark on white in both themes, because many scanners cannot read it reversed. Give it a small mark as children and it steps up to the strongest error correction, so the covered middle does not matter.

- `value` (required): `string`. What it opens or contains: a link, a ticket number, Wi-Fi details
- `level`: `'L' | 'M' | 'Q' | 'H'`, default `'M'`. Error correction: how much can be dirty or covered and still scan. L 7%, M 15%, Q 25%, H 30%
- `size`: `number`, default `160`
- `label` (required): `string`. What scanning it does, for screen readers, such as "Scan to open ticket BEF-2041"
- `children`: `React.ReactNode`
- `className`: `string`

## Functions

- `qrMatrix(text: string, level: Level = 'M'): boolean[][] | null`: The modules of a QR code as rows of booleans (true is dark), or `null` when the text does not fit (about 660 bytes at level M).

## Example

```tsx
import * as React from 'react';
import { BefMark } from '@/components/ui/icons';
import { Input } from '@/components/ui/input';
import { QrCode } from '@/components/ui/qr-code';

export default function QrCodeDemo() {
  const [link, setLink] = React.useState('https://befui.vercel.app/#/components/qr-code');
  return (
    <div className="grid w-full max-w-sm gap-4">
      <div className="flex flex-wrap items-end gap-6">
        <QrCode value={link || ' '} label="Scan to open the link" />
        <QrCode value="WIFI:T:WPA;S:Studio guest;P:open-the-door;;" size={112} label="Scan to join the guest Wi-Fi"><BefMark className="size-full" /></QrCode>
      </div>
      <label className="grid gap-1.5 text-sm font-medium">
        Link
        <Input value={link} onChange={(e) => setLink(e.target.value)} />
      </label>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-qr-code>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/qr-code.json
- Flutter: `BefQrCode`, added with `npx github:RandomKid24/befui add qr-code --flutter`

Source: https://befui.vercel.app/r/qr-code.json (`files[0].content`).

# Barcode scan (`barcode-scan`)

> One field for a hand scanner, the camera or typing. The scanner is heard anywhere on the page, a known code shows its name and an unknown one says so. Comes with a useBarcodeScanner hook.

Group: Inputs. See it work: https://befui.vercel.app/components/barcode-scan

## When to use it

- Stock, orders, delivery. Others for this job: `block:warehouse-floor` (racks as a floor), `block:order-trail` (one order and its papers), `block:control-tower` (shipments on a map), `block:train-loader` (what may stand where), `block:orders-overview` (start here: what runs out, what goes today).

## Add it

```bash
npx github:RandomKid24/befui add barcode-scan
```

```tsx
import { BarcodeScan, useBarcodeScanner } from '@/components/ui/barcode-scan';
```

The file lands in `src/components/ui/barcode-scan.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md), [input](https://befui.vercel.app/r/input.md).

## Props

### BarcodeScan
One field for every way to enter a code: a hand scanner, the phone's camera, or typing it. `find` says what a code is; without a match the person sees that at once. The camera button only shows where the browser can read codes itself (Chrome and Edge on Android and Mac).

- `find`: `(code: string) => { name: string; more?: string } | undefined`. Looks a code up. Return nothing when there is no such code
- `onScan` (required): `(code: string) => void`
- `label`: `string`, default `'Scan or type a code'`
- `anywhere`: `boolean`, default `true`. Also hear the scanner when another field, or nothing, has the focus
- `className`: `string`

## Functions

- `useBarcodeScanner(onScan: (code: string) => void, { gap = 40, least = 4, enabled = true }: { gap?: number; /** Shortest code. */ least?: number; enabled?: boolean } = {})`: Hears a hand scanner anywhere on the page. A scanner types like a keyboard, only much faster, and ends with Enter: that is how it is told apart from a person. `gap` is the longest pause between two keys in milliseconds. Raise it for a slow Bluetooth scanner.

## Example

```tsx
import * as React from 'react';
import { BarcodeScan } from '@/components/ui/barcode-scan';

const items: Record<string, { name: string; more: string }> = {
  '8901234567894': { name: 'Office chair, black', more: '34 in stock' },
  '8901234500017': { name: 'Drawer slides', more: '410 in stock' },
};

export default function BarcodeScanDemo() {
  const [cart, setCart] = React.useState<string[]>([]);
  return (
    <div className="w-full max-w-md">
      <BarcodeScan find={(code) => items[code]} onScan={(code) => setCart((c) => [...c, code])} />
      <p className="mt-3 text-xs text-muted-foreground">Try 8901234567894 or 8901234500017. A hand scanner works too, without a click first.</p>
      <ul className="mt-3 text-sm">{Object.keys(items).filter((k) => cart.includes(k)).map((k) => <li key={k} className="flex justify-between border-t py-2"><span>{items[k]!.name}</span><span className="tabular-nums">{cart.filter((c) => c === k).length}</span></li>)}</ul>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-barcode-scan>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/barcode-scan.json

Source: https://befui.vercel.app/r/barcode-scan.json (`files[0].content`).

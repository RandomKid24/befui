# Coupon input (`coupon-input`)

> Promo code field with async validation, an error message and a removable applied chip.

Group: Commerce. See it work: https://befui.vercel.app/#/components/coupon-input

## When to use it

- Type something. Others for this job: `shortcut-recorder`, `signature-field`, `signature-pad`, `label` (Field: label, hint and error), `input`.

## Add it

```bash
npx github:RandomKid24/befui add coupon-input
```

```tsx
import { CouponInput } from '@/components/ui/coupon-input';
```

The file lands in `src/components/ui/coupon-input.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md), [input](https://befui.vercel.app/r/input.md).

## Props

### CouponInput
Promo code field. `onApply` returns true (or resolves true) when the code is valid. Applied codes show as a removable chip. Codes are upper-cased as you type.

- `onApply` (required): `(code: string) => boolean | Promise<boolean>`
- `onRemove`: `() => void`
- `applied`: `string`. The code currently in effect, if any. Controlled by you
- `hint`: `React.ReactNode`. Shown under the chip, e.g. "You save ₹250"
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { CouponInput } from '@/components/ui/coupon-input';

const codes: Record<string, string> = { WELCOME10: 'You save 10% on this order', FESTIVE250: 'You save ₹250' };

export default function CouponInputDemo() {
  const [applied, setApplied] = React.useState<string>();
  return (
    <div className="w-full max-w-xs">
      <CouponInput
        applied={applied}
        hint={applied && codes[applied]}
        onApply={async (c) => { await new Promise((r) => setTimeout(r, 600)); if (!codes[c]) return false; setApplied(c); return true; }}
        onRemove={() => setApplied(undefined)}
      />
      {!applied && <p className="mt-2 px-1 text-xs text-muted-foreground">Try WELCOME10 or FESTIVE250.</p>}
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-coupon-input>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/coupon-input.json
- Flutter: `BefCouponInput`, added with `npx github:RandomKid24/befui add coupon-input --flutter`

Source: https://befui.vercel.app/r/coupon-input.json (`files[0].content`).

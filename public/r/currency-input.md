# Currency input (`currency-input`)

> Money field that groups digits as you type (1,25,000) and hands you a plain number.

Group: Inputs. See it work: https://befui.vercel.app/#/components/currency-input

## When to use it

- Type something. Others for this job: `number-stepper`, `phone-input`, `password-input`, `otp-input`, `tag-input`.

## Add it

```bash
npx github:RandomKid24/befui add currency-input
```

```tsx
import { CurrencyInput } from '@/components/ui/currency-input';
```

The file lands in `src/components/ui/currency-input.tsx`.

## Props

### CurrencyInput
Money field. Shows grouped digits (1,25,000 for en-IN) while you type and gives you a plain number through `onValueChange`.

- `value` (required): `number | null`
- `onValueChange` (required): `(v: number | null) => void`
- `currency`: `string`, default `'₹'`
- `locale`: `string`, default `'en-IN'`

Also takes <input> attributes without value, onChange, type.

## Example

```tsx
import * as React from 'react';
import { CurrencyInput } from '@/components/ui/currency-input';

export default function CurrencyInputDemo() {
  const [v, setV] = React.useState<number | null>(125000);
  return (
    <div className="grid w-60 gap-2">
      <CurrencyInput value={v} onValueChange={setV} aria-label="Salary" />
      <p className="text-xs text-muted-foreground">Value: {v ?? 'empty'}</p>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-currency-input>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/currency-input.json
- Flutter: `BefCurrencyInput`, added with `npx github:RandomKid24/befui add currency-input --flutter`

Source: https://befui.vercel.app/r/currency-input.json (`files[0].content`).

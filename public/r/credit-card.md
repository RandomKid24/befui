# Credit card (`credit-card`)

> Payment card preview that flips in 3D to show the CVV. Formats as the user types, guesses Visa, Mastercard, AmEx or RuPay, and can mask the number.

Group: Commerce. See it work: https://befui.vercel.app/#/components/credit-card

## When to use it

- Shop and payment. Others for this job: `pricing-card`, `pricing-comparison`, `rating-breakdown`, `testimonial-card`, `tag-manager`.

## Add it

```bash
npx github:RandomKid24/befui add credit-card
```

```tsx
import { CreditCard } from '@/components/ui/credit-card';
```

The file lands in `src/components/ui/credit-card.tsx`.

## Props

### CreditCard
Payment card preview that flips in 3D to show the CVV (checkout, wallet page, add-card form). Feed it the form values and it formats them as you type. Click or press Enter to flip, or control it with `flipped`. Shows the last 4 digits only when `mask` is on. Brand is guessed from the number.

- `number`: `string`, default `''`
- `name`: `string`, default `''`
- `expiry`: `string`, default `''`
- `cvv`: `string`, default `''`
- `mask`: `boolean`, default `false`
- `flipped`: `boolean`
- `onFlip`: `(flipped: boolean) => void`
- `theme`: `'primary' | 'contrast' | 'light'`, default `'contrast'`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { CreditCard } from '@/components/ui/credit-card';
import { Input } from '@/components/ui/input';

export default function CreditCardDemo() {
  const [f, setF] = React.useState({ number: '4111 1111 1111 1111', name: 'Aarav Mehta', expiry: '08/28', cvv: '' });
  const [back, setBack] = React.useState(false);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });
  return (
    <div className="grid justify-items-center gap-5">
      <CreditCard {...f} flipped={back} onFlip={setBack} />
      <div className="grid w-80 max-w-full grid-cols-2 gap-2">
        <Input className="col-span-2" aria-label="Card number" inputMode="numeric" maxLength={19} value={f.number} onChange={set('number')} onFocus={() => setBack(false)} />
        <Input className="col-span-2" aria-label="Name" value={f.name} onChange={set('name')} onFocus={() => setBack(false)} />
        <Input aria-label="Expiry" placeholder="MM/YY" maxLength={5} value={f.expiry} onChange={set('expiry')} onFocus={() => setBack(false)} />
        <Input aria-label="CVV" placeholder="CVV" inputMode="numeric" maxLength={4} value={f.cvv} onChange={set('cvv')} onFocus={() => setBack(true)} />
      </div>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-credit-card>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/credit-card.json
- Flutter: `BefCreditCard`, added with `npx github:RandomKid24/befui add credit-card --flutter`

Source: https://befui.vercel.app/r/credit-card.json (`files[0].content`).

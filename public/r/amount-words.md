# Amount in words (`amount-words`)

> Writes an amount out for a bill or a cheque: lakh and crore, or million and billion, in any currency. Use amountInWords for the text alone.

Group: Display. See it work: https://befui.vercel.app/components/amount-words

## When to use it

- Money and accounts. Others for this job: `entry-lines` (typing any list of lines), `print-sheet`, `block:property-desk`, `block:trading-desk`, `block:cash-ahead` (start here: the bank balance ahead, and which payment can wait).

## Add it

```bash
npx github:RandomKid24/befui add amount-words
```

```tsx
import { AmountWords, amountInWords } from '@/components/ui/amount-words';
```

The file lands in `src/components/ui/amount-words.tsx`.

## Props

### AmountWords
An amount written out, for the foot of a bill, a cheque or a receipt.

- `value` (required): `number`
- `label`: `string`, default `'Amount in words'`
- `system`: `'indian' | 'western'`
- `unit`: `readonly [string, string]`

Also takes <div> attributes without children.

## Types

```ts
interface AmountWordsOptions { /** Lakh and crore, or million and billion. */ system?: 'indian' | 'western'; /** Whole and part, such as ['Rupees', 'Paise'] or ['Dollars', 'Cents']. */ unit?: readonly [string, string] }
```

## Functions

- `amountInWords(n: number, { system = 'indian', unit = ['Rupees', 'Paise'] }: AmountWordsOptions = {})`: 125450.2 -> "Rupees One Lakh Twenty Five Thousand Four Hundred Fifty and Twenty Paise Only", as written on bills and cheques.

## Example

```tsx
import * as React from 'react';
import { AmountWords } from '@/components/ui/amount-words';
import { CurrencyInput } from '@/components/ui/currency-input';

export default function AmountWordsDemo() {
  const [amount, setAmount] = React.useState<number | null>(125450);
  return (
    <div className="grid w-full max-w-sm gap-4">
      <CurrencyInput aria-label="Amount" value={amount} onValueChange={setAmount} />
      <AmountWords value={amount ?? 0} />
      <AmountWords value={amount ?? 0} label="In dollars" system="western" unit={['Dollars', 'Cents']} />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-amount-words>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/amount-words.json

Source: https://befui.vercel.app/r/amount-words.json (`files[0].content`).

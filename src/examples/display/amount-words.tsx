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

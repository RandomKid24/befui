import * as React from 'react';
import { cn } from '@/lib/utils';

const ONES = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
const TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
const INDIAN = [[1e7, 'Crore'], [1e5, 'Lakh'], [1e3, 'Thousand'], [100, 'Hundred']] as const;
const WESTERN = [[1e12, 'Trillion'], [1e9, 'Billion'], [1e6, 'Million'], [1e3, 'Thousand'], [100, 'Hundred']] as const;

function words(n: number, scale: typeof INDIAN | typeof WESTERN): string {
  for (const [size, name] of scale) if (n >= size) return [words(Math.floor(n / size), scale), name, words(n % size, scale)].filter(Boolean).join(' ');
  return n < 20 ? ONES[n]! : [TENS[Math.floor(n / 10)], ONES[n % 10]].filter(Boolean).join(' ');
}

export interface AmountWordsOptions { /** Lakh and crore, or million and billion. */ system?: 'indian' | 'western'; /** Whole and part, such as ['Rupees', 'Paise'] or ['Dollars', 'Cents']. */ unit?: readonly [string, string] }

/** 125450.2 -> "Rupees One Lakh Twenty Five Thousand Four Hundred Fifty and Twenty Paise Only", as written on bills and cheques. */
export function amountInWords(n: number, { system = 'indian', unit = ['Rupees', 'Paise'] }: AmountWordsOptions = {}) {
  if (!Number.isFinite(n)) return '';
  const all = Math.round(Math.abs(n) * 100), whole = Math.floor(all / 100), part = all % 100, scale = system === 'indian' ? INDIAN : WESTERN;
  if (!all) return `${unit[0]} Zero Only`;
  return [n < 0 && 'Minus', whole > 0 && `${unit[0]} ${words(whole, scale)}`, part > 0 && `${whole ? 'and ' : ''}${words(part, scale)} ${unit[1]}`, 'Only'].filter(Boolean).join(' ');
}

/** An amount written out, for the foot of a bill, a cheque or a receipt. */
export function AmountWords({ value, label = 'Amount in words', system, unit, className, ...props }: { value: number; /** Small text above it. Empty for none. */ label?: string } & AmountWordsOptions & Omit<React.HTMLAttributes<HTMLDivElement>, 'children'>) {
  return (
    <div className={cn('text-sm', className)} {...props}>
      {label && <p className="text-xs text-muted-foreground">{label}</p>}
      <p className="font-medium text-pretty">{amountInWords(value, { system, unit })}</p>
    </div>
  );
}

# Format helpers (`format`)

> formatCurrency, formatCompact, formatPercent, formatBytes, formatDuration and a signed Currency component. Indian rupees by default.

Group: Display. See it work: https://befui.vercel.app/components/format

## When to use it

- One number and its status (money, compact, percent, bytes, duration). Others for this job: `stat-card`, `kpi-strip` (several numbers in one row), `gauge`, `range-gauge` (poor, fair, good), `progress`.

## Add it

```bash
npx github:RandomKid24/befui add format
```

```tsx
import { Currency, formatCurrency, formatCompact, formatPercent, formatBytes, formatDuration, dayPlus, dayGap, formatDay, plural } from '@/components/ui/format';
```

The file lands in `src/components/ui/format.tsx`.

## Props

### Currency
Renders an amount, tinted when `signed`: green for gains, red for losses, with an explicit + sign.

- `value` (required): `number`
- `signed`: `boolean`, default `false`
- `className`: `string`
- `currency`: `string`
- `locale`: `string`
- `compact`: `boolean`
- `decimals`: `number`

## Functions

- `formatCurrency(n: number, opts: { currency?: string; locale?: string; compact?: boolean; decimals?: number } = {})`: Number and unit formatting helpers. Defaults to Indian rupees and en-IN digit grouping (1,25,000); pass `currency` and `locale` to change.
- `formatCompact(n: number, locale = 'en-IN')`: 12400 -> "12.4K"; in en-IN, 1250000 -> "12.5L".
- `formatPercent(n: number, whole = false, digits = 1)`: 0.1234 -> "12.3%". Pass a whole number with `whole` (12.34 -> "12.3%").
- `formatBytes(bytes: number)`: 1536 -> "1.5 KB".
- `formatDuration(seconds: number)`: 3725 seconds -> "1h 2m". Seconds are dropped once past an hour.
- `dayPlus(day: string, n: number)`
- `dayGap(from: string, to: string)`
- `formatDay(day: string, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' }, locale = 'en-GB')`: '2026-12-24' -> "24 Dec". Pass Intl options for more or less.
- `plural(n: number, one: string, many = `${one}s`)`: 1, "bill" -> "1 bill"; 1250, "bill" -> "1,250 bills".

## Example

```tsx
import { Currency, formatBytes, formatCompact, formatCurrency, formatDuration, formatPercent } from '@/components/ui/format';

const rows: [string, string][] = [
  ['formatCurrency(1250000)', formatCurrency(1250000)],
  ['formatCurrency(1250000, { compact: true })', formatCurrency(1250000, { compact: true })],
  ['formatCurrency(4999.5, { currency: "USD", locale: "en-US" })', formatCurrency(4999.5, { currency: 'USD', locale: 'en-US' })],
  ['formatCompact(48200)', formatCompact(48200)],
  ['formatPercent(0.1234)', formatPercent(0.1234)],
  ['formatBytes(1536000)', formatBytes(1536000)],
  ['formatDuration(3725)', formatDuration(3725)],
];

export default function FormatDemo() {
  return (
    <div className="grid w-full max-w-xl grid-cols-[minmax(0,1fr)] gap-4">
      <dl className="grid grid-cols-[minmax(0,1fr)] gap-1.5 rounded-xl border bg-card p-4 font-mono text-xs">
        {rows.map(([call, out]) => <div key={call} className="flex justify-between gap-4"><dt className="min-w-0 truncate text-muted-foreground">{call}</dt><dd className="shrink-0 font-semibold text-foreground">{out}</dd></div>)}
      </dl>
      <p className="flex gap-4 text-sm">Net change: <Currency value={42500} signed /> <Currency value={-18200} signed /></p>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-currency>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/format.json

Source: https://befui.vercel.app/r/format.json (`files[0].content`).

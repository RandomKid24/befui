# Number ticker (`number-ticker`)

> Counts up to a value with easing once it scrolls into view.

Group: Motion. See it work: https://befui.vercel.app/#/components/number-ticker

## When to use it

- One number and its status. Others for this job: `format` (money, compact, percent, bytes, duration), `stat-card`, `kpi-strip` (several numbers in one row), `gauge`, `range-gauge` (poor, fair, good).

## Add it

```bash
npx github:RandomKid24/befui add number-ticker
```

```tsx
import { NumberTicker, CountText, splitCount } from '@/components/ui/number-ticker';
```

The file lands in `src/components/ui/number-ticker.tsx`.

## Props

### NumberTicker
Shows `value` from the first paint and eases to the new number when it changes. Pass `countUp` to also count from 0 once it scrolls into view.

- `value` (required): `number`
- `duration`: `number`, default `1200`
- `decimals`: `number`, default `0`
- `countUp`: `boolean`, default `false`
- `prefix`: `string`, default `''`
- `suffix`: `string`, default `''`
- `className`: `string`

### CountText
Already formatted text whose number counts up the first time it is seen, and eases to the new one when it changes.

- `children` (required): `string | number`
- `duration`: `number`, default `900`

## Functions

- `splitCount(text: string)`: Finds the one number in a label like "₹4.2L" or "1,284 users". Null when there is none or more than one ("9:00", "3 / 10").

## Example

```tsx
import { NumberTicker } from '@/components/ui/number-ticker';

export default function NumberTickerDemo() {
  return (
    <div className="grid grid-cols-3 gap-6 sm:gap-10 text-center">
      {[
        { v: 14820, l: 'Employees onboarded', p: '' },
        { v: 98.6, l: 'Payroll accuracy', s: '%', d: 1 },
        { v: 4.2, l: 'Revenue', p: '₹', s: 'Cr', d: 1 },
      ].map((x) => (
        <div key={x.l}>
          <NumberTicker countUp value={x.v} prefix={x.p} suffix={x.s} decimals={x.d} className="text-3xl font-semibold sm:text-4xl tracking-tight" />
          <p className="mt-1 text-sm text-muted-foreground">{x.l}</p>
        </div>
      ))}
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-number-ticker>`, `<bef-count-text>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/number-ticker.json
- Flutter: `BefNumberTicker`, added with `npx github:RandomKid24/befui add number-ticker --flutter`

Source: https://befui.vercel.app/r/number-ticker.json (`files[0].content`).

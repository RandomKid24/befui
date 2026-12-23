# KPI strip (`kpi-strip`)

> A row of headline numbers sharing one border with dividers between them, with change arrows. The strip at the top of a dashboard.

Group: Charts. See it work: https://befui.vercel.app/#/components/kpi-strip

## When to use it

- One number and its status (several numbers in one row). Others for this job: `gauge`, `range-gauge` (poor, fair, good), `progress`, `progress-ring`, `ring-chart` (several goals).

## Add it

```bash
npx github:RandomKid24/befui add kpi-strip
```

```tsx
import { KpiStrip } from '@/components/ui/kpi-strip';
```

The file lands in `src/components/ui/kpi-strip.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md), [number-ticker](https://befui.vercel.app/r/number-ticker.md).

## Props

### KpiStrip
A row of headline numbers sharing one border with a divider between them, the strip that sits at the top of a dashboard. It is one card, not four, so it stays tidy: two columns on a phone, all in a row from tablet up.

- `items` (required): `Kpi[]`
- `className`: `string`

## Types

```ts
interface Kpi {
  label: string;
  value: React.ReactNode;
  /** Percent change. Positive renders green, negative red (flip with `inverse`). */
  delta?: number;
  /** For measures where down is good, like churn or cost. */
  inverse?: boolean;
  hint?: string;
}
```

## Example

```tsx
import { KpiStrip } from '@/components/ui/kpi-strip';

export default function KpiStripDemo() {
  return (
    <KpiStrip
      className="w-[44rem] max-w-full"
      items={[
        { label: 'Revenue', value: '₹48.2L', delta: 12.5, hint: 'vs last month' },
        { label: 'Active users', value: '8,420', delta: 4.1 },
        { label: 'Churn', value: '2.3%', delta: -0.6, inverse: true },
        { label: 'Open tickets', value: '64', delta: 9.0, inverse: true },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-kpi-strip>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/kpi-strip.json

Source: https://befui.vercel.app/r/kpi-strip.json (`files[0].content`).

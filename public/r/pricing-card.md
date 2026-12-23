# Pricing card (`pricing-card`)

> Plan card whose price counts to the new value. The highlighted plan gets a travelling border beam.

Group: Commerce. See it work: https://befui.vercel.app/#/components/pricing-card

## When to use it

- Shop and payment. Others for this job: `pricing-comparison`, `rating-breakdown`, `testimonial-card`, `tag-manager`, `product-card`.

## Add it

```bash
npx github:RandomKid24/befui add pricing-card
```

```tsx
import { PricingCard } from '@/components/ui/pricing-card';
```

The file lands in `src/components/ui/pricing-card.tsx`. It comes with: [badge](https://befui.vercel.app/r/badge.md), [border-beam](https://befui.vercel.app/r/border-beam.md), [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md), [number-ticker](https://befui.vercel.app/r/number-ticker.md).

## Props

### PricingCard
Plan card. Change `price` and the number counts to the new value. `highlighted` adds the travelling border beam and a badge.

- `name` (required): `string`
- `price` (required): `number`
- `currency`: `string`, default `'₹'`
- `period`: `string`, default `'/seat/month'`
- `description`: `string`
- `features` (required): `string[]`
- `cta`: `string`, default `'Get started'`
- `highlighted`: `boolean`
- `badge`: `string`, default `'Most popular'`
- `onSelect`: `() => void`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { PricingCard } from '@/components/ui/pricing-card';
import { Segmented } from '@/components/ui/segmented';

export default function PricingCardDemo() {
  const [plan, setPlan] = React.useState<'monthly' | 'yearly'>('monthly');
  const y = plan === 'yearly';
  return (
    <div className="grid justify-items-center gap-6">
      <Segmented value={plan} onValueChange={setPlan} options={[{ value: 'monthly', label: 'Monthly' }, { value: 'yearly', label: 'Yearly, save 20%' }]} />
      <div className="flex flex-wrap items-stretch justify-center gap-4">
        <PricingCard name="Starter" description="For teams up to 25." price={y ? 239 : 299} features={['Leave and attendance', 'Employee directory', 'Email support']} />
        <PricingCard highlighted name="Growth" description="Payroll included." price={y ? 399 : 499} features={['Everything in Starter', 'Payroll and payslips', 'Approvals workflow', 'Priority support']} />
      </div>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-pricing-card>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/pricing-card.json
- Flutter: `BefPricingCard`, added with `npx github:RandomKid24/befui add pricing-card --flutter`

Source: https://befui.vercel.app/r/pricing-card.json (`files[0].content`).

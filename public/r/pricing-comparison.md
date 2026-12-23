# Pricing comparison (`pricing-comparison`)

> The feature grid under a pricing page: plans across the top, features down the side, checks and short text in the cells.

Group: Commerce. See it work: https://befui.vercel.app/#/components/pricing-comparison

## When to use it

- Shop and payment. Others for this job: `rating-breakdown`, `testimonial-card`, `tag-manager`, `product-card`, `order-summary`.

## Add it

```bash
npx github:RandomKid24/befui add pricing-comparison
```

```tsx
import { PricingComparison } from '@/components/ui/pricing-comparison';
```

The file lands in `src/components/ui/pricing-comparison.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### PricingComparison
The feature grid under a pricing page: plans across the top (one highlighted), features down the side, a check, a dash or a short text in each cell. Group related features by passing a `group` row (a feature with no values). Scrolls sideways on a phone with the feature names pinned.

- `plans` (required): `PricingPlan[]`
- `features` (required): `(PricingFeature | { group: string })[]`
- `className`: `string`

## Types

```ts
interface PricingPlan {
  name: string;
  price: string;
  note?: string;
  /** Highlights the column as the plan to pick. */
  featured?: boolean;
}

interface PricingFeature {
  label: string;
  /** One value per plan: true (included), false (not included) or text such as "5 seats". */
  values: (boolean | string)[];
}
```

## Example

```tsx
import { PricingComparison } from '@/components/ui/pricing-comparison';

export default function PricingComparisonDemo() {
  return (
    <PricingComparison
      className="w-[44rem] max-w-full"
      plans={[{ name: 'Starter', price: '₹0' }, { name: 'Team', price: '₹499', note: 'per seat, monthly', featured: true }, { name: 'Business', price: '₹1,299', note: 'per seat, monthly' }]}
      features={[
        { group: 'Core' },
        { label: 'Projects', values: ['3', 'Unlimited', 'Unlimited'] },
        { label: 'Team members', values: ['2', '25', '250'] },
        { label: 'Activity history', values: ['7 days', '1 year', 'Forever'] },
        { group: 'Security' },
        { label: 'Single sign-on', values: [false, false, true] },
        { label: 'Audit log', values: [false, true, true] },
        { label: 'Priority support', values: [false, true, true] },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-pricing-comparison>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/pricing-comparison.json

Source: https://befui.vercel.app/r/pricing-comparison.json (`files[0].content`).

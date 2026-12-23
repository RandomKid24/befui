# Testimonial card (`testimonial-card`)

> Customer quote with avatar, role and optional star rating.

Group: Commerce. See it work: https://befui.vercel.app/#/components/testimonial-card

## When to use it

- Shop and payment. Others for this job: `tag-manager`, `product-card`, `order-summary`, `order-tracker`, `credit-card`.

## Add it

```bash
npx github:RandomKid24/befui add testimonial-card
```

```tsx
import { TestimonialCard } from '@/components/ui/testimonial-card';
```

The file lands in `src/components/ui/testimonial-card.tsx`. It comes with: [avatar](https://befui.vercel.app/r/avatar.md), [icons](https://befui.vercel.app/r/icons.md).

## Props

### TestimonialCard
Customer quote with name, role and optional star rating.

- `quote` (required): `string`
- `name` (required): `string`
- `role`: `string`
- `src`: `string`
- `rating`: `number`. 1 to 5
- `className`: `string`

## Example

```tsx
import { TestimonialCard } from '@/components/ui/testimonial-card';

export default function TestimonialCardDemo() {
  return <TestimonialCard className="max-w-sm" rating={5} name="Ananya Rao" role="Head of People, Northwind" quote="We replaced three spreadsheets with one screen. Approvals that took a day now take minutes." />;
}
```

## Without React

- HTML and htmx: `<bef-testimonial-card>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/testimonial-card.json
- Flutter: `BefTestimonialCard`, added with `npx github:RandomKid24/befui add testimonial-card --flutter`

Source: https://befui.vercel.app/r/testimonial-card.json (`files[0].content`).

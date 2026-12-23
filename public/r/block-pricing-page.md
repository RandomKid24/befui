# Pricing page (`block:pricing-page`)

> Headline, monthly or yearly switch, three plan cards with a highlighted one, and an FAQ.

A whole screen, Marketing. See it work: https://befui.vercel.app/#/blocks/pricing-page

## When to use it

- Marketing site. Others for this job: `block:team-page`, `block:contact-page`, `block:landing-page`.

## Add it

```bash
npx github:RandomKid24/befui add block:pricing-page
```

```tsx
import PricingPage from '@/blocks/pricing-page';

<PricingPage />
```

The file lands in `src/blocks/pricing-page.tsx`. It comes with: [accordion](https://befui.vercel.app/r/accordion.md), [pricing-card](https://befui.vercel.app/r/pricing-card.md), [reveal](https://befui.vercel.app/r/reveal.md), [segmented](https://befui.vercel.app/r/segmented.md), [toast](https://befui.vercel.app/r/toast.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-pricing-page.json (`files[0].content`).

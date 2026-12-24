# Wealth review (`block:wealth-review`)

> Savings as one hundred dots, one for each percent. Dots that drifted wear the colour of where they belong, and the trades that fix it are worked out in whole units, with the tax.

A whole screen, Money. See it work: https://befui.vercel.app/dashboards/wealth-review

## When to use it

- Money and accounts. Others for this job: `block:property-desk`, `block:trading-desk`, `block:accounts-overview` (start here: the bank balance ahead, bills, GST), `block:cash-ahead` (which payment can wait), `invoice-entry` (GST bill).

## Add it

```bash
npx github:RandomKid24/befui add block:wealth-review
```

```tsx
import WealthReview from '@/blocks/wealth-review';

<WealthReview />
```

The file lands in `src/blocks/wealth-review.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [segmented](https://befui.vercel.app/r/segmented.md), [slider](https://befui.vercel.app/r/slider.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

## Functions

- `rebalance(add: number, band: number): Trade[]`: The trades that bring the plan back. New money buys first. Something is sold only when a part is outside the limits, and never units bought within the last year. Units are whole, so a little cash is always left over.
- `hundred(values: number[]): number[]`: Whole dots that add up to one hundred: round down, then give the spare ones to the largest remainders.

Source: https://befui.vercel.app/r/block-wealth-review.json (`files[0].content`).

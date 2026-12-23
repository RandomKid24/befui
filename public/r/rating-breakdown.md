# Rating breakdown (`rating-breakdown`)

> Review summary: big average, stars and a bar per star level. Rows can act as filters. Bars fill in on scroll.

Group: Commerce. See it work: https://befui.vercel.app/#/components/rating-breakdown

## When to use it

- Shop and payment. Others for this job: `testimonial-card`, `tag-manager`, `product-card`, `order-summary`, `order-tracker`.

## Add it

```bash
npx github:RandomKid24/befui add rating-breakdown
```

```tsx
import { RatingBreakdown } from '@/components/ui/rating-breakdown';
```

The file lands in `src/components/ui/rating-breakdown.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md), [icons](https://befui.vercel.app/r/icons.md).

## Props

### RatingBreakdown
Review summary: big average, five stars, and a bar per star level with its count (product page, app store listing). `counts` is the number of ratings for 5, 4, 3, 2 and 1 stars, in that order. Bars fill in on scroll. Pass `onSelect` to make each row a filter button; `selected` marks the active one.

- `counts` (required): `[number, number, number, number, number]`
- `selected`: `number | null`
- `onSelect`: `(stars: number | null) => void`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { RatingBreakdown } from '@/components/ui/rating-breakdown';

export default function RatingBreakdownDemo() {
  const [sel, setSel] = React.useState<number | null>(null);
  return (
    <div className="grid w-[32rem] max-w-full gap-3">
      <RatingBreakdown counts={[812, 340, 96, 38, 54]} selected={sel} onSelect={setSel} />
      <p className="text-center text-xs text-muted-foreground">{sel ? `Showing ${sel}-star reviews` : 'Click a row to filter reviews'}</p>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-rating-breakdown>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/rating-breakdown.json
- Flutter: `BefRatingBreakdown`, added with `npx github:RandomKid24/befui add rating-breakdown --flutter`

Source: https://befui.vercel.app/r/rating-breakdown.json (`files[0].content`).

# Product card (`product-card`)

> Product tile with image, rating, price with strike-through, discount tag, wishlist heart and Add button. Also exports Price.

Group: Commerce. See it work: https://befui.vercel.app/components/product-card

## When to use it

- Shop and payment. Others for this job: `order-summary`, `order-tracker`, `credit-card`, `pricing-card`, `pricing-comparison`.
- Shop. Others for this job: `block:analytics-dashboard` (start here: sales, customers, products), `block:checkout-page`, `block:invoice-page`.

## Add it

```bash
npx github:RandomKid24/befui add product-card
```

```tsx
import { Price, ProductCard } from '@/components/ui/product-card';
```

The file lands in `src/components/ui/product-card.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md), [rating](https://befui.vercel.app/r/rating.md).

## Props

### Price
Formatted price. Pass `compareAt` to show the old price struck through.

- `amount` (required): `number`
- `compareAt`: `number`
- `currency`: `string`, default `'INR'`
- `locale`: `string`, default `'en-IN'`
- `className`: `string`

### ProductCard
Product tile: image, name, rating, price, wishlist heart and an Add button. Shows a discount tag when `compareAt` is set.

- `image`: `string`
- `name` (required): `string`
- `category`: `string`
- `price` (required): `number`
- `compareAt`: `number`
- `rating`: `number`
- `reviews`: `number`
- `wishlisted`: `boolean`, default `false`
- `onWishlist`: `(next: boolean) => void`
- `onAdd`: `() => void`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { Price, ProductCard } from '@/components/ui/product-card';
import { toast } from '@/components/ui/toast';

const art = (a: string, b: string, glyph: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240"><rect width="240" height="240" fill="${a}"/><circle cx="120" cy="120" r="62" fill="${b}"/><text x="120" y="136" font-family="sans-serif" font-size="44" text-anchor="middle" fill="white">${glyph}</text></svg>`)}`;

const products = [
  { id: 'p1', name: 'Wireless keyboard', category: 'Accessories', price: 3499, compareAt: 4999, rating: 4.6, reviews: 128, image: art('#e0e7ff', '#4f46e5', 'K') },
  { id: 'p2', name: 'Noise-cancelling headphones', category: 'Audio', price: 8999, rating: 4.8, reviews: 412, image: art('#fce7f3', '#db2777', 'H') },
  { id: 'p3', name: 'Standing desk mat', category: 'Office', price: 1299, compareAt: 1599, rating: 4.2, reviews: 57, image: art('#dcfce7', '#16a34a', 'M') },
];

export default function ProductCardDemo() {
  const [liked, setLiked] = React.useState<Record<string, boolean>>({ p2: true });
  return (
    <div className="flex flex-wrap justify-center gap-4">
      {products.map(({ id, ...p }) => (
        <ProductCard key={id} {...p} wishlisted={!!liked[id]} onWishlist={(v) => setLiked({ ...liked, [id]: v })} onAdd={() => toast.success('Added to cart', p.name)} />
      ))}
      <p className="w-full text-center text-xs text-muted-foreground">Standalone price: <Price amount={2499} compareAt={3299} /></p>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-price>`, `<bef-product-card>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/product-card.json
- Flutter: `BefProductCard`, added with `npx github:RandomKid24/befui add product-card --flutter`

Source: https://befui.vercel.app/r/product-card.json (`files[0].content`).

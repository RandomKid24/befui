# Carousel (`carousel`)

> Scroll-snap slides with arrows and animated dots.

Group: Display. See it work: https://befui.vercel.app/#/components/carousel

## When to use it

- Group content. Others for this job: `image-gallery`, `media-player`, `code-block`, `terminal`, `markdown`.

## Add it

```bash
npx github:RandomKid24/befui add carousel
```

```tsx
import { Carousel } from '@/components/ui/carousel';
```

The file lands in `src/components/ui/carousel.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### Carousel
Scroll-snap carousel. Swipe, trackpad and keyboard scroll work natively; arrows and dots are extras.

- `children` (required): `React.ReactNode`
- `className`: `string`

## Example

```tsx
import { Carousel } from '@/components/ui/carousel';

const slides = [
  ['bg-primary text-primary-foreground', 'Hire faster'],
  ['bg-foreground text-background', 'Onboard in a day'],
  ['bg-accent text-accent-foreground', 'Pay on time'],
];

export default function CarouselDemo() {
  return (
    <Carousel className="w-full max-w-md">
      {slides.map(([g, t]) => (
        <div key={t} className={`grid h-48 place-items-center ${g} text-2xl font-semibold`}>{t}</div>
      ))}
    </Carousel>
  );
}
```

## Without React

- HTML and htmx: `<bef-carousel>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/carousel.json
- Flutter: `BefCarousel`, added with `npx github:RandomKid24/befui add carousel --flutter`

Source: https://befui.vercel.app/r/carousel.json (`files[0].content`).

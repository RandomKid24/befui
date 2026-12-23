# Image gallery (`image-gallery`)

> Masonry grid of images of different heights with a hover zoom and caption. onSelect gives the index.

Group: Display. See it work: https://befui.vercel.app/#/components/image-gallery

## When to use it

- Group content. Others for this job: `media-player`, `code-block`, `terminal`, `markdown`, `kbd`.

## Add it

```bash
npx github:RandomKid24/befui add image-gallery
```

```tsx
import { ImageGallery } from '@/components/ui/image-gallery';
```

The file lands in `src/components/ui/image-gallery.tsx`.

## Props

### ImageGallery
Masonry grid: images of different heights packed into columns with no gaps, each zooming a little on hover with its caption sliding up. `onSelect` gets the index, so you can open the picture in an image viewer or a dialog. Columns follow the width of the card.

- `images` (required): `GalleryImage[]`
- `onSelect`: `(index: number) => void`
- `className`: `string`

## Types

```ts
interface GalleryImage {
  src: string;
  alt: string;
  /** Width over height, so the layout is right before the image loads. Default 1. */
  ratio?: number;
  caption?: string;
}
```

## Example

```tsx
import { ImageGallery } from '@/components/ui/image-gallery';

/** Inline SVG pictures so the demo needs no network; use real photo URLs in your app. */
const pic = (a: string, b: string, w: number, h: number) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#g)"/></svg>`)}`;

export default function ImageGalleryDemo() {
  const data: [string, string, number, number, string][] = [
    ['#6366f1', '#ec4899', 4, 5, 'Sunset'], ['#06b6d4', '#10b981', 1, 1, 'Lagoon'], ['#f59e0b', '#ef4444', 4, 3, 'Ember'],
    ['#8b5cf6', '#3b82f6', 3, 4, 'Dusk'], ['#14b8a6', '#84cc16', 1, 1, 'Meadow'], ['#f43f5e', '#f59e0b', 5, 4, 'Spice'],
  ];
  return <ImageGallery className="w-[32rem] max-w-full" images={data.map(([a, b, w, h, c]) => ({ src: pic(a, b, w * 100, h * 100), alt: c, ratio: w / h, caption: c }))} />;
}
```

## Without React

- HTML and htmx: `<bef-image-gallery>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/image-gallery.json

Source: https://befui.vercel.app/r/image-gallery.json (`files[0].content`).

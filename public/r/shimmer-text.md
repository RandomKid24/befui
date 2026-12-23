# Shimmer text (`shimmer-text`)

> Text with a light sweep passing over it.

Group: Motion. See it work: https://befui.vercel.app/#/components/shimmer-text

## When to use it

- Marketing and polish. Others for this job: `border-beam`, `spotlight-card`, `tilt-card`, `confetti`, `motion-hooks`.

## Add it

```bash
npx github:RandomKid24/befui add shimmer-text
```

```tsx
import { ShimmerText } from '@/components/ui/shimmer-text';
```

The file lands in `src/components/ui/shimmer-text.tsx`.

## Props

### ShimmerText
Text with a light sweep passing over it. Good for "new" labels and loading copy.

Takes <span> attributes.

## Example

```tsx
import { ShimmerText } from '@/components/ui/shimmer-text';

export default function ShimmerTextDemo() {
  return <ShimmerText className="text-2xl font-semibold">Generating your report…</ShimmerText>;
}
```

## Without React

- HTML and htmx: `<bef-shimmer-text>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/shimmer-text.json
- Flutter: `BefShimmerText`, added with `npx github:RandomKid24/befui add shimmer-text --flutter`

Source: https://befui.vercel.app/r/shimmer-text.json (`files[0].content`).

# Image compare (`compare`)

> Before and after slider. Drag or use arrow keys.

Group: Display. See it work: https://befui.vercel.app/#/components/compare

## When to use it

- History and audit (before and after pictures). Others for this job: `changelog`, `version-log`, `timeline`, `activity-feed`, `audit-log` (one row per event).

## Add it

```bash
npx github:RandomKid24/befui add compare
```

```tsx
import { Compare } from '@/components/ui/compare';
```

The file lands in `src/components/ui/compare.tsx`.

## Props

### Compare
Before/after image slider. Drag the handle, or focus it and use arrow keys.

- `before` (required): `string`
- `after` (required): `string`
- `className`: `string`

## Example

```tsx
import { Compare } from '@/components/ui/compare';

const svg = (a: string, t: string) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><rect width="640" height="360" fill="${a}"/><text x="320" y="195" font-family="sans-serif" font-size="48" font-weight="700" fill="white" text-anchor="middle">${t}</text></svg>`)}`;

export default function CompareDemo() {
  return <Compare className="w-[32rem] max-w-full" before={svg('#1e293b', 'Before')} after={svg('#2563eb', 'After')} />;
}
```

## Without React

- HTML and htmx: `<bef-compare>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/compare.json

Source: https://befui.vercel.app/r/compare.json (`files[0].content`).

# Coachmark (`coachmark`)

> A single new-feature hint pinned to one element with a Got it button. Lighter than a tour; can remember it was dismissed.

Group: Overlays. See it work: https://befui.vercel.app/#/components/coachmark

## When to use it

- Guide a new user (one hint). Others for this job: `onboarding-checklist`, `onboarding-carousel` (mobile), `tour` (spotlight steps).

## Add it

```bash
npx github:RandomKid24/befui add coachmark
```

```tsx
import { Coachmark } from '@/components/ui/coachmark';
```

The file lands in `src/components/ui/coachmark.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md). npm packages: `@radix-ui/react-popover`.

## Props

### Coachmark
A single "new feature" hint pinned to one element: wrap the element, give a title and a line, and a small bubble with a Got it button appears beside it once. Lighter than the tour. Pass `persistKey` to remember it was dismissed, so users only see it once.

- `title` (required): `string`
- `description`: `string`
- `persistKey`: `string`
- `open`: `boolean`
- `onDismiss`: `() => void`
- `side`: `'top' | 'right' | 'bottom' | 'left'`, default `'bottom'`
- `children` (required): `React.ReactNode`

## Example

```tsx
import { Button } from '@/components/ui/button';
import { Coachmark } from '@/components/ui/coachmark';

/** Pinned beside the button. Dismiss it, then reload: with persistKey it stays gone (clear site data to see it again). */
export default function CoachmarkDemo() {
  return (
    <div className="py-24">
      <Coachmark persistKey="demo-export" title="New: export to PDF" description="Send any report as a PDF from here.">
        <Button variant="outline">Export</Button>
      </Coachmark>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-coachmark>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/coachmark.json

Source: https://befui.vercel.app/r/coachmark.json (`files[0].content`).

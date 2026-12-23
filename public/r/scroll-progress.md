# Scroll progress (`scroll-progress`)

> Thin bar that fills as you scroll the page or a container.

Group: Navigation. See it work: https://befui.vercel.app/#/components/scroll-progress

## When to use it

- Frame and navigation. Others for this job: `user-menu`, `org-switcher`, `split-pane`, `resizable-panels`, `app-shell`.

## Add it

```bash
npx github:RandomKid24/befui add scroll-progress
```

```tsx
import { ScrollProgress } from '@/components/ui/scroll-progress';
```

The file lands in `src/components/ui/scroll-progress.tsx`.

## Props

### ScrollProgress
Thin bar fixed to the top that fills as the page scrolls. Pass `target` to follow a scroll container instead.

- `target`: `React.RefObject<HTMLElement | null>`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { ScrollProgress } from '@/components/ui/scroll-progress';

export default function ScrollProgressDemo() {
  const box = React.useRef<HTMLDivElement>(null);
  return (
    <div ref={box} className="h-48 w-full max-w-md overflow-auto rounded-lg border">
      <ScrollProgress target={box} />
      <div className="space-y-3 p-4 text-sm text-muted-foreground">
        {Array.from({ length: 14 }, (_, i) => <p key={i}>Scroll this box. The bar at the top tracks your position, paragraph {i + 1}.</p>)}
      </div>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-scroll-progress>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/scroll-progress.json

Source: https://befui.vercel.app/r/scroll-progress.json (`files[0].content`).

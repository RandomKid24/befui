# Motion hooks (`motion-hooks`)

> The shared motion behind boards, lists and menus: items slide to their new places, a dragged item lifts and follows a mouse or finger, and one highlight stretches to the chosen item.

Group: Motion. See it work: https://befui.vercel.app/#/components/motion-hooks

## When to use it

- Marketing and polish. Others for this job: `landing-sections` (hero, features, stats, FAQ, footer), `marquee`, `reveal`, `typewriter`, `shimmer-text`.

## Add it

```bash
npx github:RandomKid24/befui add motion-hooks
```

```tsx
import { useFlip, useDragLift, useStretch } from '@/components/ui/motion-hooks';
```

The file lands in `src/components/ui/motion-hooks.tsx`.

## Functions

- `useFlip(root: React.RefObject<HTMLElement | null>)`: Every child of `root` with `data-flip="id"` slides from its old place to its new one after a render. `root` and anything between it and the items must be positioned. `from(id, point)` makes one item fly in from a point on screen.
- `useDragLift({ locate, drop }: { locate: (x: number, y: number) => S | null; drop: (id: string, slot: S, releasedAt: { x: number; y: number }) => void })`: Drag with a mouse, pen or finger. A copy of the item lifts, tilts the way you move it and follows the pointer. A finger has to rest on the item for a moment first, so swiping still scrolls; an element with `data-grip` starts at once. `locate` returns where a drop at that point would land (or null), `drop` applies it. Escape cancels.
- `useStretch(container: React.RefObject<HTMLElement | null>, pick: (root: HTMLElement) => HTMLElement | null | undefined, axis: 'x' | 'y' = 'x')`: Where to draw one highlight behind the chosen item. Its front edge leaves first and the back edge catches up, so it stretches. `pick` finds the chosen element; offsets are read against the container, which must be positioned. `axis` is the direction it travels: 'x' for a row (`style` holds left and right), 'y' for a menu column (top and bottom).

## Example

```tsx
import * as React from 'react';
import { Button } from '@/components/ui/button';
import { useFlip } from '@/components/ui/motion-hooks';

export default function MotionHooksDemo() {
  const [order, setOrder] = React.useState(['Design', 'Build', 'Test', 'Ship']);
  const list = React.useRef<HTMLUListElement>(null);
  useFlip(list);
  return (
    <div className="grid justify-items-center gap-3">
      <ul ref={list} className="relative flex flex-wrap justify-center gap-2">
        {order.map((o) => <li key={o} data-flip={o} className="rounded-lg border bg-card px-4 py-2 text-[13px] font-medium shadow-sm">{o}</li>)}
      </ul>
      <Button variant="outline" onClick={() => setOrder([...order.slice(1), order[0]!])}>Move the first to the end</Button>
    </div>
  );
}
```

Source: https://befui.vercel.app/r/motion-hooks.json (`files[0].content`).

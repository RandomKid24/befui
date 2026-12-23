# Drawer (`drawer`)

> Panel that slides in from any edge and follows your finger: drag the grip to dismiss. Bottom drawers can rest half open (snap points) and be pulled to full height.

Group: Overlays. See it work: https://befui.vercel.app/#/components/drawer

## When to use it

- Ask, explain, show on top (follows the finger). Others for this job: `bottom-sheet` (mobile), `popover`, `hover-card`, `tooltip` (also InfoTip and TruncatedText), `dropdown-menu`.

## Add it

```bash
npx github:RandomKid24/befui add drawer
```

```tsx
import { Drawer } from '@/components/ui/drawer';
```

The file lands in `src/components/ui/drawer.tsx`. npm packages: `@radix-ui/react-dialog`.

## Props

### Drawer
Drawer that slides in from any edge and follows your finger or mouse: drag the grip toward the edge to dismiss it. On `side="bottom"`, `snapPoints` (fractions of its height, e.g. [0.4, 1]) let it rest half open and be dragged to full. Radix Dialog underneath (focus trap, Escape, backdrop click). Keep a title for screen readers.

- `open` (required): `boolean`
- `onOpenChange` (required): `(open: boolean) => void`
- `side`: `'bottom' | 'top' | 'left' | 'right'`, default `'bottom'`
- `title` (required): `string`
- `description`: `string`
- `snapPoints`: `number[]`, default `[1]`. Resting heights as fractions of the drawer, smallest first. Bottom only
- `children`: `React.ReactNode`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Drawer } from '@/components/ui/drawer';

type Side = 'bottom' | 'top' | 'left' | 'right';

/** Four edges. The bottom one rests half open (snap points 0.5 and 1): drag its grip up for full height, down to dismiss. */
export default function DrawerDemo() {
  const [side, setSide] = React.useState<Side>('bottom'); // kept after closing so it leaves through the edge it came from
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <div className="flex flex-wrap gap-2">
        {(['bottom', 'right', 'left', 'top'] as const).map((s) => <Button key={s} variant="outline" onClick={() => { setSide(s); setOpen(true); }} className="capitalize">{s}</Button>)}
      </div>
      <Drawer open={open} onOpenChange={setOpen} side={side} snapPoints={side === 'bottom' ? [0.5, 1] : undefined} title="Order #4821" description="Drag the grip toward the edge to dismiss.">
        <ul className="grid gap-2 pb-4 text-sm">
          {['Wireless keyboard', 'USB-C hub', 'Desk mat', 'Monitor arm', 'Cable organiser', 'Laptop stand', 'Webcam'].map((i) => (
            <li key={i} className="flex justify-between rounded-lg border px-3 py-2.5"><span>{i}</span><span className="text-muted-foreground">1 x</span></li>
          ))}
        </ul>
        <Button className="mb-4 w-full" onClick={() => setOpen(false)}>Done</Button>
      </Drawer>
    </>
  );
}
```

## Without React

- HTML and htmx: `<bef-drawer>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/drawer.json

Source: https://befui.vercel.app/r/drawer.json (`files[0].content`).

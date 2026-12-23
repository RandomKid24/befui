# Floating stage (`floating-stage`)

> A scene that fills the frame, such as a map or a floor plan, with panels that float over it. Drag a panel by its header or move it with the arrow keys; it stays inside and comes to the front. On a phone the panels stack under the scene.

Group: Layout. See it work: https://befui.vercel.app/#/components/floating-stage

## When to use it

- Things with a place (a scene that fills the screen, with panels over it). Others for this job: `seat-map` (rows, aisles and price zones), `annotated-figure` (name the parts of a drawing or photo), `india-map`, `world-map`, `network-graph` (services or people joined by lines).

## Add it

```bash
npx github:RandomKid24/befui add floating-stage
```

```tsx
import { FloatingStage, FloatingPanel, keepInside } from '@/components/ui/floating-stage';
```

The file lands in `src/components/ui/floating-stage.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### FloatingStage
A full-size scene (a map, a floor, a chart) with panels floating over it. When the stage itself is wide enough the panels float and can be moved; below that the scene comes first and the panels follow it as a normal page. Your own classes can follow the stage too: `@5xl/stage:` is 1024px, the default.

- `backdrop`: `React.ReactNode | ((size: StageSize) => React.ReactNode)`. The scene. A function gets the stage size, for scenes that are drawn in pixels
- `sceneClassName`: `string`. Height of the scene on a narrow stage, such as `h-96`
- `height`: `number`, default `760`. Height in pixels while the panels float
- `floatsFrom`: `number`, default `1024`. Width of the stage, in pixels, from which the panels float
- `children`: `React.ReactNode`

Also takes <div> attributes without children.

### FloatingPanel

- `title`: `string`. Names the panel. Without it there is no header, so nothing to drag
- `note`: `React.ReactNode`
- `at`: `'top-left' | 'top' | 'top-right' | 'left' | 'right' | 'bottom-left' | 'bottom' | 'bottom-right'`. A corner or edge to sit at. Or give `x` and `y`, any CSS length from the start and top
- `x`: `string`
- `y`: `string`
- `width`: `number | 'auto'`, default `280`
- `movable`: `boolean`, default `true`. The header can be dragged, or its grip moved with the arrow keys
- `bare`: `boolean`. No surface: the content stands on the scene itself
- `offset`: `PanelOffset`. Where it was moved to, if you want to hold it yourself (to draw lines to it, or to save it)
- `onOffsetChange`: `(offset: PanelOffset) => void`
- `onClose`: `() => void`
- `actions`: `React.ReactNode`
- `bodyClassName`: `string`

Also takes HTML attributes without title.

## Types

```ts
interface StageSize { width: number; height: number; /** False on a narrow stage, where panels stack under the backdrop. */ floating: boolean }

interface PanelOffset { x: number; y: number }
```

## Functions

- `keepInside(want: PanelOffset, home: { left: number; top: number; width: number; height: number }, stage: { width: number; height: number }, gap = 8): PanelOffset`: Keeps a panel inside the stage: how far it may move from where it was placed. Pure, so it can be tested.

## Example

```tsx
import * as React from 'react';
import { Button } from '@/components/ui/button';
import { FloatingPanel, FloatingStage } from '@/components/ui/floating-stage';

const shops = [{ id: 'Pune', x: 30, y: 62, sold: 412 }, { id: 'Nagpur', x: 58, y: 34, sold: 268 }, { id: 'Goa', x: 44, y: 80, sold: 143 }];

export default function FloatingStageDemo() {
  const [shop, setShop] = React.useState(shops[0]!);
  const [open, setOpen] = React.useState(true);
  return (
    <FloatingStage
      height={440}
      floatsFrom={600}
      className="w-full rounded-xl border"
      sceneClassName="h-64"
      backdrop={
        <div className="absolute inset-0 bg-muted bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:20px_20px]">
          {shops.map((s) => <Button key={s.id} size="sm" variant={s === shop ? 'primary' : 'outline'} aria-pressed={s === shop} onClick={() => { setShop(s); setOpen(true); }} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${s.x}%`, top: `${s.y}%` }}>{s.id}</Button>)}
        </div>
      }
    >
      <FloatingPanel title="All shops" note="This week" at="top-right" width={220}><p className="text-2xl font-semibold tabular-nums">{shops.reduce((t, s) => t + s.sold, 0)}</p><p className="text-xs text-muted-foreground">orders</p></FloatingPanel>
      {open && <FloatingPanel title={shop.id} note="Drag me by this bar" at="bottom-left" width={260} onClose={() => setOpen(false)}><p className="text-sm">{shop.sold} orders this week.</p></FloatingPanel>}
    </FloatingStage>
  );
}
```

## Without React

- HTML and htmx: `<bef-floating-stage>`, `<bef-floating-panel>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/floating-stage.json

Source: https://befui.vercel.app/r/floating-stage.json (`files[0].content`).

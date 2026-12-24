# Widget board (`widget-board`)

> A dashboard people arrange themselves: drag cards to a new place, pull a corner to resize, remove them, and add more from a tray that shows each widget live and small. Works with the arrow keys, and gives you the layout to save.

Group: Layout. See it work: https://befui.vercel.app/components/widget-board

## When to use it

- Dashboard people customise, add widget, drag and drop cards (the board and the tray, you bring the cards and save the layout). Others for this job: `block:analytics-dashboard` (a finished one).

## Add it

```bash
npx github:RandomKid24/befui add widget-board
```

```tsx
import { WidgetBoard } from '@/components/ui/widget-board';
```

The file lands in `src/components/ui/widget-board.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md), [motion-hooks](https://befui.vercel.app/r/motion-hooks.md).

## Props

### WidgetBoard
A dashboard people arrange themselves. While `editing`, cards are dragged to a new place, pulled larger by the corner or removed, and a tray at the bottom shows the widgets that are not on the board yet, each one live and small. Everything works with the arrow keys too. Controlled: `value` is the layout, `onChange` gets the new one to save. A widget your code no longer has is skipped.

- `widgets` (required): `readonly BoardWidget[]`
- `value` (required): `readonly WidgetPlace[]`
- `onChange` (required): `(next: WidgetPlace[]) => void`
- `editing`: `boolean`, default `false`
- `onEditingChange`: `(editing: boolean) => void`. Called by Done, and by the button on an empty board
- `className`: `string`

## Types

```ts
interface BoardWidget {
  id: string;
  title: string;
  /** One line in the tray that says what it shows. */
  about?: string;
  /** Size to start with: `w` in twelfths of the board, `h` in rows of 4.5rem. */
  w: number;
  h: number;
  minW?: number;
  minH?: number;
  /**
   * The widget itself. It gets the whole cell, so give it `h-full`, and let long lists scroll inside it. Its cell is a container
   * named `widget`, so `@md/widget:` follows its width.
   */
  body: React.ReactNode;
}

interface WidgetPlace { id: string; w: number; h: number }
```

## Example

```tsx
import * as React from 'react';
import { Button } from '@/components/ui/button';
import { WidgetBoard, type BoardWidget, type WidgetPlace } from '@/components/ui/widget-board';

const card = 'flex h-full flex-col rounded-[1.25rem] border bg-card p-4';
const Figure = ({ name, value, more }: { name: string; value: string; more: string }) => <div className={card}><p className="text-sm text-muted-foreground">{name}</p><p className="mt-auto text-2xl font-semibold tabular-nums">{value}</p><p className="text-xs text-muted-foreground">{more}</p></div>;
const Bars = ({ name, data }: { name: string; data: number[] }) => <div className={card}><p className="text-sm font-medium">{name}</p><div className="mt-3 flex min-h-16 flex-1 items-end gap-2">{data.map((v, i) => <span key={i} className={i === data.indexOf(Math.max(...data)) ? 'flex-1 rounded-md bg-primary' : 'flex-1 rounded-md bg-secondary'} style={{ height: `${v}%` }} />)}</div></div>;
const List = ({ name, rows }: { name: string; rows: string[][] }) => <div className={card}><p className="text-sm font-medium">{name}</p><ul className="mt-2 divide-y text-[13px]">{rows.map(([a, b]) => <li key={a} className="flex justify-between py-2"><span>{a}</span><span className="tabular-nums text-muted-foreground">{b}</span></li>)}</ul></div>;

// `w` is out of 12, `h` counts rows of 4.5rem
const widgets: BoardWidget[] = [
  { id: 'open', title: 'Open tickets', w: 4, h: 2, minW: 3, body: <Figure name="Open tickets" value="38" more="6 are older than a day" /> },
  { id: 'reply', title: 'First reply', w: 4, h: 2, minW: 3, body: <Figure name="First reply" value="14 min" more="2 min faster than last week" /> },
  { id: 'happy', title: 'Happy customers', about: 'Share of good ratings', w: 4, h: 2, minW: 3, body: <Figure name="Happy customers" value="94%" more="212 ratings" /> },
  { id: 'week', title: 'Tickets by day', w: 7, h: 4, minH: 3, body: <Bars name="Tickets by day" data={[52, 88, 71, 64, 49, 22, 18]} /> },
  { id: 'team', title: 'Who is on it', w: 5, h: 4, minW: 4, minH: 3, body: <List name="Who is on it" rows={[['Asha', '12'], ['Joel', '9'], ['Zoya', '8'], ['Nobody yet', '9']]} /> },
  { id: 'hours', title: 'Busy hours', about: 'When tickets come in', w: 5, h: 3, body: <Bars name="Busy hours" data={[20, 45, 90, 70, 55, 80, 40, 15]} /> },
  { id: 'topics', title: 'What it is about', about: 'Tickets by subject', w: 4, h: 4, minH: 3, body: <List name="What it is about" rows={[['Delivery', '16'], ['Refunds', '11'], ['Sign in', '7'], ['Other', '4']]} /> },
];

export default function WidgetBoardDemo() {
  const [layout, setLayout] = React.useState<WidgetPlace[]>(widgets.slice(0, 5).map(({ id, w, h }) => ({ id, w, h })));
  const [editing, setEditing] = React.useState(true);
  return (
    <div className="w-full">
      <div className="mb-4 flex h-9 items-center justify-between"><p className="text-lg font-semibold tracking-tight">Support</p>{!editing && <Button size="sm" variant="outline" onClick={() => setEditing(true)}>Edit board</Button>}</div>
      <WidgetBoard widgets={widgets} value={layout} onChange={setLayout} editing={editing} onEditingChange={setEditing} />
    </div>
  );
}
```

Source: https://befui.vercel.app/r/widget-board.json (`files[0].content`).

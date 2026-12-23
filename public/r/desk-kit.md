# Desk kit (`desk-kit`)

> Dashboard pieces: a page greeting that draws its accent rule, headline tiles with a filled hero and trend line, rounded bars with a labelled highlight, and a tick dial.

Group: Charts. See it work: https://befui.vercel.app/#/components/desk-kit

## When to use it

- Homes and property (small pieces for dashboards). Others for this job: `smart-home-tiles`, `return-calculator`.

## Add it

```bash
npx github:RandomKid24/befui add desk-kit
```

```tsx
import { DeskHeader, StatTile, CapsuleBars, TickDial } from '@/components/ui/desk-kit';
```

The file lands in `src/components/ui/desk-kit.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md), [floating-shell](https://befui.vercel.app/r/floating-shell.md), [number-ticker](https://befui.vercel.app/r/number-ticker.md).

## Props

### DeskHeader
Large page greeting with a one-line summary, a short accent rule that draws in, and actions on the right.

- `title` (required): `string`
- `summary`: `React.ReactNode`
- `actions`: `React.ReactNode`
- `className`: `string`

### StatTile
One headline number. `hero` fills it with the primary colour; give the first tile of a row that.

- `label` (required): `string`
- `value` (required): `React.ReactNode`
- `note`: `React.ReactNode`
- `trend`: `number[]`
- `hero`: `boolean`
- `className`: `string`

### CapsuleBars
Rounded bars on faint tracks. One is filled and labelled; point at or focus another to move the label to it.

- `data` (required): `{ label: string; value: number; pending?: boolean }[]`. Mark a bar `pending` when there is nothing to show for it yet (a day still to come): it is drawn hatched
- `label` (required): `string`. What the chart shows, for screen readers
- `highlight`: `number`, default `data.reduce((last, d, i) => (d.pending ? last : i), 0)`
- `format`: `(n: number) => string`, default `String`
- `height`: `number`, default `220`
- `className`: `string`

### TickDial
A dial made of short ticks that light up to the value, with the number in the middle.

- `value` (required): `number`
- `min`: `number`, default `0`
- `max`: `number`, default `100`
- `label` (required): `string`
- `display`: `React.ReactNode`
- `ticks`: `number`, default `48`
- `size`: `number`, default `200`
- `className`: `string`

## Example

```tsx
import { CapsuleBars, DeskHeader, StatTile, TickDial } from '@/components/ui/desk-kit';

export default function DeskKitDemo() {
  return (
    <div className="grid w-full max-w-3xl gap-3">
      <DeskHeader title="Good morning" summary="Demo figures" />
      <div className="grid gap-3 sm:grid-cols-2">
        <StatTile hero label="Orders this week" value="248" note="31 more than last week" trend={[21, 28, 25, 34, 31, 44, 41]} />
        <StatTile label="Returns" value="9" note="3 waiting for pickup" trend={[4, 2, 3, 1, 2, 2, 1]} />
      </div>
      <div className="grid items-center gap-3 sm:grid-cols-[1fr_auto]">
        <CapsuleBars label="Orders by day" data={[['Mon', 31], ['Tue', 28], ['Wed', 40], ['Thu', 34], ['Fri', 52], ['Sat', 41], ['Sun', 0]].map(([label, value]) => ({ label: String(label), value: Number(value), pending: label === 'Sun' }))} highlight={4} />
        <TickDial value={72} label="of target" display="72%" />
      </div>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-desk-header>`, `<bef-stat-tile>`, `<bef-capsule-bars>`, `<bef-tick-dial>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/desk-kit.json

Source: https://befui.vercel.app/r/desk-kit.json (`files[0].content`).

# Seat map (`seat-map`)

> Pick seats on a plan of rows, aisles and price zones. Taken and held seats, wheelchair spaces, arrow keys, a limit that explains itself, and a finder for seats side by side.

Group: Inputs. See it work: https://befui.vercel.app/#/components/seat-map

## When to use it

- Things with a place (rows, aisles and price zones). Others for this job: `annotated-figure` (name the parts of a drawing or photo), `india-map`, `world-map`, `network-graph` (services or people joined by lines), `floating-stage` (a scene that fills the screen, with panels over it).
- Bookings and seats. Others for this job: `event-calendar`, `block:box-office`.

## Add it

```bash
npx github:RandomKid24/befui add seat-map
```

```tsx
import { SeatMap, seatRow, findSeats } from '@/components/ui/seat-map';
```

The file lands in `src/components/ui/seat-map.tsx`.

## Props

### SeatMap
Pick seats on a plan: a theatre, a coach, a flight. Click or tap seats, or move with the arrow keys and choose with Space. Seats out of reach say why, and `max` stops the choice with a message instead of ignoring the click.

- `rows` (required): `SeatRow[]`
- `zones` (required): `SeatZone[]`
- `value` (required): `string[]`
- `onValueChange` (required): `(ids: string[]) => void`
- `max`: `number`, default `8`
- `stage`: `string`, default `'Stage'`. Name of what the seats face. Empty to leave it out
- `curve`: `number`, default `0`. How far the ends of a row bend towards the stage, in px
- `size`: `number`, default `26`
- `format`: `(price: number) => string`, default `String`
- `canPick`: `(seat: Seat) => boolean`, default `(s) => s.status === 'free'`. Which seats can be chosen. Staff screens can allow held ones
- `label`: `string`, default `'Seats'`
- `className`: `string`

## Types

```ts
interface SeatRow { label: string; seats: (Seat | null)[] }

interface Seat { id: string; status: SeatStatus; zone: string; accessible?: boolean }

type SeatStatus = 'free' | 'taken' | 'held';

interface SeatZone { id: string; name: string; price: number }
```

## Functions

- `seatRow(label: string, pattern: string, zone: string): SeatRow`: Writes a row as text: `o` free, `x` taken, `h` held, `w` free wheelchair space, `.` aisle. `seatRow('A', 'oox.oooo', 'stalls')`
- `findSeats(rows: SeatRow[], count: number, zone?: string): string[]`: The best block of `count` free seats side by side: nearest the middle, and nearer the front when two are equal. Never across an aisle.

## Example

```tsx
import * as React from 'react';
import { Button } from '@/components/ui/button';
import { NumberStepper } from '@/components/ui/number-stepper';
import { SeatMap, findSeats, seatRow } from '@/components/ui/seat-map';

const ZONES = [{ id: 'front', name: 'Front', price: 900 }, { id: 'rear', name: 'Rear', price: 550 }];
const ROWS = [
  seatRow('A', 'oox.xxoooo.oox', 'front'),
  seatRow('B', 'ooo.xxxxoo.ooo', 'front'),
  seatRow('C', 'xoo.oooxxo.oxx', 'front'),
  seatRow('D', 'ooo.oooooo.ooo', 'rear'),
  seatRow('E', 'xxo.ohhhho.ooo', 'rear'),
  seatRow('F', 'wwo.oooooo.oww', 'rear'),
];
const rupees = (v: number) => `₹${v.toLocaleString('en-IN')}`;

export default function SeatMapDemo() {
  const [seats, setSeats] = React.useState<string[]>(['B8', 'B9']);
  const [party, setParty] = React.useState(2);
  const all = ROWS.flatMap((r) => r.seats);
  const total = seats.reduce((n, id) => n + (ZONES.find((z) => z.id === all.find((s) => s?.id === id)?.zone)?.price ?? 0), 0);
  return (
    <div className="grid w-full max-w-xl gap-5">
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <span>We are</span>
        <NumberStepper value={party} onValueChange={setParty} min={1} max={6} />
        <Button variant="outline" onClick={() => setSeats(findSeats(ROWS, party))}>Seat us together</Button>
      </div>
      <SeatMap rows={ROWS} zones={ZONES} value={seats} onValueChange={setSeats} max={6} curve={14} format={rupees} label="Hall 2" />
      <div className="flex items-baseline justify-between gap-4 border-t pt-4 text-sm">
        <span className="text-muted-foreground">{seats.length ? `Seats ${seats.join(', ')}` : 'No seats chosen'}</span>
        <span className="text-lg font-semibold tabular-nums">{rupees(total)}</span>
      </div>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-seat-map>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/seat-map.json
- Flutter: `BefSeat`, `BefSeatRow`, `BefSeatZone`, `BefSeatMap`, added with `npx github:RandomKid24/befui add seat-map --flutter`

Source: https://befui.vercel.app/r/seat-map.json (`files[0].content`).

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

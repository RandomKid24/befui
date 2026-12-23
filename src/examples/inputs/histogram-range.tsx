import * as React from 'react';
import { HistogramRange } from '@/components/ui/histogram-range';

// 240 nightly prices, most of them around 3,500 with a long tail
const PRICES = Array.from({ length: 240 }, (_, i) => {
  const wave = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
  return Math.round((900 + wave ** 2.2 * 11000 + ((i * 37) % 23) * 60) / 50) * 50;
});

export default function HistogramRangeDemo() {
  const [price, setPrice] = React.useState<[number, number]>([2000, 6500]);
  return (
    <div className="w-full max-w-sm">
      <HistogramRange label="Price per night" noun="stays" data={PRICES} min={500} max={13000} step={50} value={price} onValueChange={setPrice} format={(v) => `₹${v.toLocaleString('en-IN')}`} />
    </div>
  );
}

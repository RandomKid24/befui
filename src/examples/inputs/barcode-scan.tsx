import * as React from 'react';
import { BarcodeScan } from '@/components/ui/barcode-scan';

const items: Record<string, { name: string; more: string }> = {
  '8901234567894': { name: 'Office chair, black', more: '34 in stock' },
  '8901234500017': { name: 'Drawer slides', more: '410 in stock' },
};

export default function BarcodeScanDemo() {
  const [cart, setCart] = React.useState<string[]>([]);
  return (
    <div className="w-full max-w-md">
      <BarcodeScan find={(code) => items[code]} onScan={(code) => setCart((c) => [...c, code])} />
      <p className="mt-3 text-xs text-muted-foreground">Try 8901234567894 or 8901234500017. A hand scanner works too, without a click first.</p>
      <ul className="mt-3 text-sm">{Object.keys(items).filter((k) => cart.includes(k)).map((k) => <li key={k} className="flex justify-between border-t py-2"><span>{items[k]!.name}</span><span className="tabular-nums">{cart.filter((c) => c === k).length}</span></li>)}</ul>
    </div>
  );
}

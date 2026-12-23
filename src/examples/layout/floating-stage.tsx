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

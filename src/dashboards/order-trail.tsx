'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { FloatingPanel, FloatingStage, type PanelOffset, type StageSize } from '@/components/ui/floating-stage';
import { formatCurrency } from '@/components/ui/format';
import { CheckCircleIcon, ClockIcon, FileTextIcon, InvoiceIcon, TruckIcon, WalletIcon } from '@/components/ui/icons';
import { NumberStepper } from '@/components/ui/number-stepper';
import { cn } from '@/lib/utils';

/** `day` is a date like 2026-01-09, `late` days past the due date (below 0: not due yet), `how` the way it was paid. */
export type Trip = { id: string; qty: number; day: string; signed?: boolean; bill?: { id: string; paid: number; late: number; how?: string } };
/** `what` is the item, `unit` the word for several of them, `stock` how many are in the warehouse, `terms` the days a customer has to pay. */
export type Order = { id: string; who: string; what: string; unit: string; day: string; qty: number; price: number; stock: number; terms: number; trips: Trip[] };
const TODAY = '2026-01-12';
const START: Order = {
  id: 'SO-2217', who: 'Nova Interiors', what: 'visitor chairs', unit: 'chairs', day: '2025-12-04', qty: 120, price: 3250, stock: 30, terms: 30,
  trips: [
    { id: 'DN-481', qty: 40, day: '2025-12-18', signed: true, bill: { id: 'INV-902', paid: 130_000, late: 0, how: 'By bank transfer' } },
    { id: 'DN-497', qty: 35, day: '2026-01-02', signed: true, bill: { id: 'INV-917', paid: 0, late: 9 } },
    { id: 'DN-510', qty: 15, day: '2026-01-09', signed: true },
  ],
};
const LEFT_TO_SEND = 'left';

/** Where the order's money stands. You can only bill what was sent, and only collect what was billed. */
export function trail({ qty, price, trips }: Pick<Order, 'qty' | 'price' | 'trips'>) {
  const sent = trips.reduce((n, t) => n + t.qty, 0);
  const billed = trips.reduce((n, t) => n + (t.bill ? t.qty : 0), 0);
  const paid = trips.reduce((n, t) => n + (t.bill?.paid ?? 0), 0);
  return { value: qty * price, sent, billed, paid, toSend: Math.max(0, qty - sent) * price, toBill: (sent - billed) * price, toCollect: billed * price - paid };
}

const money = (n: number) => formatCurrency(n);
const date = (day: string, month: 'short' | 'long' = 'short') => new Date(`${day.slice(0, 10)}T00:00`).toLocaleDateString('en-GB', { day: 'numeric', month });
const days = (n: number) => `${n} ${n === 1 ? 'day' : 'days'}`;
type Box = { id: string; col: 0 | 1 | 2 | 3; row: number };
const WIDE = [236, 228, 224, 208], ROW = 149, TOP = 118;

/** Wants one sales order with its deliveries, each with its invoice if there is one. Pass the saved order back after a callback: it replaces what is on screen, with the real numbers. */
export default function OrderTrail({ order: given = START, today = TODAY, onSend, onStock, onBill, onPaid }: {
  order?: Order;
  /** yyyy-mm-dd */
  today?: string;
  onSend?: (orderId: string, qty: number) => void;
  /** New stock came in for what is left. */
  onStock?: (orderId: string, qty: number) => void;
  onBill?: (tripId: string, amount: number) => void;
  onPaid?: (tripId: string, amount: number) => void;
}) {
  const [order, setOrder] = React.useState(given);
  const [seen, setSeen] = React.useState(given);
  if (seen !== given) { setSeen(given); setOrder(given); }
  const [moved, setMoved] = React.useState<Record<string, PanelOffset>>({});
  const [hot, setHot] = React.useState<string | null>(null);
  const [send, setSend] = React.useState(Infinity); // as many as there are
  const t = trail(order);
  const left = Math.max(0, order.qty - t.sent);
  const can = Math.min(left, order.stock);
  const amount = Math.min(send, can);
  const edit = (id: string, f: (t: Trip) => Trip) => setOrder((o) => ({ ...o, trips: o.trips.map((x) => (x.id === id ? f(x) : x)) }));

  // where every paper sits: the order in the first column, then one row per delivery
  const rows = [...order.trips.map((x) => x.id), ...(left ? [LEFT_TO_SEND] : [])];
  const boxes: Box[] = [{ id: 'order', col: 0, row: 0.5 }, ...rows.flatMap((id, row) => (id === LEFT_TO_SEND ? [{ id, col: 1 as const, row }] : [{ id, col: 1 as const, row }, { id: `${id}-bill`, col: 2 as const, row }, ...(order.trips[row]!.bill ? [{ id: `${id}-pay`, col: 3 as const, row }] : [])]))];
  const place = (b: Box, width: number) => {
    const gap = (width - 56 - WIDE.reduce((a, n) => a + n, 0)) / 3;
    return { x: 28 + WIDE.slice(0, b.col).reduce((a, n) => a + n + gap, 0), y: TOP + b.row * ROW };
  };
  const spot = (id: string, width: number) => { const b = boxes.find((x) => x.id === id)!; const p = place(b, width); const o = moved[id] ?? { x: 0, y: 0 }; return { x: p.x + o.x, y: p.y + o.y, w: WIDE[b.col]! }; };
  const lines = order.trips.flatMap((x) => [
    { from: 'order', to: x.id, part: x.qty / (order.qty || 1), text: `${x.qty}`, done: true },
    { from: x.id, to: `${x.id}-bill`, part: x.qty / (order.qty || 1), text: '', done: !!x.bill },
    ...(x.bill ? [{ from: `${x.id}-bill`, to: `${x.id}-pay`, part: x.qty / (order.qty || 1), text: '', done: x.bill.paid >= x.qty * order.price }] : []),
  ]).concat(left ? [{ from: 'order', to: LEFT_TO_SEND, part: left / order.qty, text: `${left}`, done: false }] : []);

  const wires = ({ width, floating }: StageSize) => (
    <div className="absolute inset-0 bg-muted bg-[radial-gradient(color-mix(in_oklab,var(--foreground)_16%,transparent)_1px,transparent_1.2px)] [background-size:22px_22px]">
      {floating && (
        <svg aria-hidden className="absolute inset-0 size-full">
          {lines.map((l) => {
            const a = spot(l.from, width), b = spot(l.to, width);
            const x1 = a.x + a.w, y1 = a.y + 34, x2 = b.x, y2 = b.y + 34, bend = Math.max(30, Math.abs(x2 - x1) / 2);
            const on = !hot || hot === l.to || hot === l.from;
            return (
              <g key={`${l.from}-${l.to}`} className={cn('transition-opacity duration-(--dur-fast)', !on && 'opacity-25')}>
                <path d={`M${x1} ${y1}C${x1 + bend} ${y1} ${x2 - bend} ${y2} ${x2} ${y2}`} fill="none" strokeWidth={Math.max(3, l.part * 30)} strokeLinecap="butt" strokeDasharray={l.done ? undefined : '6 5'} className={l.done ? 'stroke-primary/35' : 'stroke-foreground/25'} />
              </g>
            );
          })}
          {/* each number sits on its own line, past the point where the lines part */}
          {lines.filter((l) => l.text).map((l) => {
            const a = spot(l.from, width), b = spot(l.to, width);
            const x1 = a.x + a.w;
            return <g key={l.to} transform={`translate(${x1 + 0.61 * (b.x - x1)} ${a.y + 34 + 0.718 * (b.y - a.y)})`}><rect x={-20} y={-11} width={40} height={22} rx={6} className="fill-card stroke-border" /><text textAnchor="middle" y={4} className="fill-foreground text-[12px] font-medium tabular-nums">{l.text}</text></g>;
          })}
        </svg>
      )}
    </div>
  );

  // one paper on the canvas; `size` is not known here, so the start position is written as the same sum in CSS
  const paper = (id: string, title: string, note: React.ReactNode, children: React.ReactNode, todo = false) => {
    const b = boxes.find((x) => x.id === id)!;
    const before = WIDE.slice(0, b.col).reduce((a, n) => a + n, 0);
    const all = WIDE.reduce((a, n) => a + n, 0);
    return (
      <FloatingPanel
        key={id} title={title} note={note} width={WIDE[b.col]}
        x={`calc(${28 + before}px + (100% - ${56 + all}px) * ${b.col / 3})`} y={`${place(b, 1200).y}px`}
        offset={moved[id] ?? { x: 0, y: 0 }} onOffsetChange={(o) => setMoved((m) => ({ ...m, [id]: o }))}
        onMouseEnter={() => setHot(id)} onMouseLeave={() => setHot(null)}
        className={cn('@5xl/stage:animate-[rise_var(--dur-medium)_var(--ease-out)_both] @5xl/stage:transition-[top]', todo && 'border-dashed border-foreground/40 bg-background/80 shadow-none')}
      >{children}</FloatingPanel>
    );
  };
  const steps = [{ name: 'Ordered', n: t.value }, { name: 'Sent', n: t.sent * order.price }, { name: 'Billed', n: t.billed * order.price }, { name: 'Paid', n: t.paid }];
  const stuck = t.toCollect || t.toBill ? `${money(t.toCollect + t.toBill)} is delivered but not paid` : left ? `${left} ${order.unit} still to send` : 'This order is finished';

  return (
    <FloatingStage height={Math.max(790, TOP + rows.length * ROW + 86)} sceneClassName="hidden @5xl/stage:block" className="rounded-2xl border" backdrop={wires}>
      <FloatingPanel bare x="1.75rem" y="1.5rem" width={560} className="pt-5 @5xl/stage:pt-0">
        <p className="text-[13px] text-muted-foreground">Order {order.id}, {order.who}</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight">{stuck}</h1>
      </FloatingPanel>

      {paper('order', 'Sales order', date(order.day, 'long'), <>
        <p className="text-2xl font-semibold tabular-nums">{order.qty}</p>
        <p className="text-[13px] text-muted-foreground">{order.what} at {money(order.price)}</p>
        <dl className="mt-3 grid gap-1.5 border-t pt-3 text-[13px]">
          <div className="flex justify-between"><dt className="text-muted-foreground">Sent</dt><dd className="tabular-nums">{t.sent}</dd></div>
          <div className="flex justify-between"><dt className="text-muted-foreground">Left</dt><dd className="tabular-nums">{left}</dd></div>
          <div className="flex justify-between"><dt className="text-muted-foreground">In the warehouse</dt><dd className="tabular-nums">{order.stock}</dd></div>
        </dl>
      </>)}

      {order.trips.map((x) => (
        <React.Fragment key={x.id}>
          {paper(x.id, x.id.startsWith('new-') ? 'New delivery' : `Delivery ${x.id}`, date(x.day), <p className="flex items-center gap-2 text-[13px]"><TruckIcon className="size-4 text-muted-foreground" />{x.qty} {order.unit}, {x.signed ? 'signed for' : 'on the way'}</p>)}
          {x.bill
            ? paper(`${x.id}-bill`, x.bill.id ? `Invoice ${x.bill.id}` : 'New invoice', `${x.qty} ${order.unit}`, <p className="flex items-center gap-2 text-[13px]"><InvoiceIcon className="size-4 text-muted-foreground" /><span className="font-semibold tabular-nums">{money(x.qty * order.price)}</span></p>)
            : paper(`${x.id}-bill`, 'Not billed yet', `${x.qty} ${order.unit}, ${money(x.qty * order.price)}`, <Button size="sm" className="w-full" onClick={() => { edit(x.id, (y) => ({ ...y, bill: { id: '', paid: 0, late: -order.terms } })); onBill?.(x.id, x.qty * order.price); }}><FileTextIcon />Make the invoice</Button>, true)}
          {x.bill && (x.bill.paid >= x.qty * order.price
            ? paper(`${x.id}-pay`, 'Paid', x.bill.how ?? 'In full', <p className="flex items-center gap-2 text-[13px]"><CheckCircleIcon className="size-4 text-success" /><span className="font-semibold tabular-nums">{money(x.bill.paid)}</span></p>)
            : paper(`${x.id}-pay`, 'Waiting for payment', <span className={cn('inline-flex items-center gap-1', x.bill.late > 0 && 'text-destructive')}><ClockIcon className="size-3" />{x.bill.late > 0 ? `${days(x.bill.late)} late` : x.bill.late ? `Due in ${days(-x.bill.late)}` : 'Due today'}</span>, <Button size="sm" variant="outline" className="w-full" onClick={() => { edit(x.id, (y) => ({ ...y, bill: { ...y.bill!, paid: y.qty * order.price } })); onPaid?.(x.id, x.qty * order.price - x.bill!.paid); }}><WalletIcon />Record {money(x.qty * order.price - x.bill.paid)}</Button>, true))}
        </React.Fragment>
      ))}
      {left > 0 && paper(LEFT_TO_SEND, `${left} still to send`, can ? `${order.stock} in the warehouse` : 'None in the warehouse', can ? (
        <div className="flex items-center justify-between gap-2"><NumberStepper label={`How many ${order.unit} to send`} value={amount} min={1} max={can} onValueChange={setSend} /><Button size="sm" onClick={() => { setOrder((o) => ({ ...o, stock: o.stock - amount, trips: [...o.trips, { id: `new-${o.trips.length}`, qty: amount, day: today }] })); onSend?.(order.id, amount); }}>Send</Button></div>
      ) : <Button size="sm" variant="outline" className="w-full" onClick={() => { setOrder((o) => ({ ...o, stock: left })); onStock?.(order.id, left); }}>New stock came in</Button>, true)}

      <FloatingPanel at="bottom" width={760} aria-label="How far the order is" bodyClassName="grid grid-cols-2 gap-x-4 gap-y-3 !py-3 sm:grid-cols-4">
        {steps.map((s, i) => (
          <div key={s.name}>
            <p className="flex items-baseline justify-between gap-2 text-[13px]"><span className="text-muted-foreground">{s.name}</span><span className="font-semibold tabular-nums">{formatCurrency(s.n, { compact: true })}</span></p>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-secondary"><div className={cn('h-full rounded-full transition-[width] duration-(--dur-medium) ease-out', i === 3 ? 'bg-success' : 'bg-primary')} style={{ width: `${(s.n / (t.value || 1)) * 100}%` }} /></div>
          </div>
        ))}
      </FloatingPanel>
      {Object.values(moved).some((o) => o.x || o.y) && <FloatingPanel at="top-right" width="auto" bare className="hidden @5xl/stage:block"><Button size="sm" variant="outline" onClick={() => setMoved({})}>Tidy up</Button></FloatingPanel>}
    </FloatingStage>
  );
}

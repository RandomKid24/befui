'use client';

import * as React from 'react';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { besideDial, DialShell } from '@/components/ui/dial-shell';
import { formatCurrency, plural } from '@/components/ui/format';
import { ArrowRightIcon, ChevronDownIcon, ChevronUpIcon } from '@/components/ui/icons';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { cn } from '@/lib/utils';

export interface WheelOrder { id: string; customer: string; place: string; stage: string; /** Hours at this stage. */ waits: number; lines: readonly { item: string; qty: number; price: number }[] }
export interface WheelStage { id: string; label: string; /** What the button says that sends an order to the next stage. None at the end. */ next?: string; /** Hours an order may stay here. */ limit?: number }

const STAGES: readonly WheelStage[] = [
  { id: 'new', label: 'New', next: 'Start packing', limit: 4 }, { id: 'packing', label: 'Packing', next: 'Mark as packed', limit: 6 }, { id: 'ready', label: 'Ready', next: 'Hand to driver', limit: 12 },
  { id: 'road', label: 'On the way', next: 'Mark as delivered', limit: 48 }, { id: 'done', label: 'Delivered' }, { id: 'back', label: 'Returned' },
];
const SHOWN = 7, ROW = 4.75;
const worth = (o: WheelOrder) => o.lines.reduce((a, l) => a + l.qty * l.price, 0), wait = (h: number) => (h < 24 ? `${h} h` : plural(Math.round(h / 24), 'day'));

/** Orders by where they are. Turn the wheel to a stage: its orders stand along the curve, and the one you pick lies beside them, ready to be sent on. */
export default function OrderWheel({ orders: given = demoOrders, stages = STAGES, stage = 'packing', name = 'Parcel & Co', user = 'Ivy Costa', onMove, className = 'h-[max(42rem,min(56rem,100dvh-2.5rem))] rounded-[2rem]' }: {
  orders?: readonly WheelOrder[];
  stages?: readonly WheelStage[];
  stage?: string;
  name?: string;
  user?: string;
  onMove?: (order: string, to: string) => void;
  className?: string;
}) {
  const [moved, setMoved] = React.useState<Readonly<Record<string, string>>>({}), [at, setAt] = React.useState(stage), [picked, setPicked] = React.useState(''), [from, setFrom] = React.useState(0);
  const orders = given.map((o) => (moved[o.id] ? { ...o, stage: moved[o.id]!, waits: 0 } : o)), i = Math.max(0, stages.findIndex((s) => s.id === at)), here = stages[i]!, to = stages[i + 1];
  const list = orders.filter((o) => o.stage === here.id).sort((a, b) => b.waits - a.waits), start = Math.min(from, Math.max(0, list.length - SHOWN)), rows = list.slice(start, start + SHOWN), open = list.find((o) => o.id === picked) ?? list[0], late = (o: WheelOrder) => here.limit != null && o.waits > here.limit;
  const ticket = React.useRef<HTMLElement>(null); // on a phone it lies under the list
  const turn = (id: string) => { setAt(id); setPicked(''); setFrom(0); };
  const send = (o: WheelOrder) => { if (!to) return; setMoved({ ...moved, [o.id]: to.id }); setPicked(list[list.indexOf(o) + 1]?.id ?? ''); onMove?.(o.id, to.id); };
  const step = (by: number, label: string, icon: React.ReactNode, off: boolean) => <Button size="icon" shape="pill" variant="secondary" aria-label={label} disabled={off} onClick={() => setFrom(start + by)}>{icon}</Button>;

  return (
    <DialShell className={className} label="Stages" value={here.id} onChange={turn} items={stages.map((s) => ({ id: s.id, label: s.label, count: orders.filter((o) => o.stage === s.id).length }))}
      brand={<span className="flex items-center gap-2.5 text-[17px] font-semibold tracking-tight"><span aria-hidden className="size-6 rounded-full border-[6px] border-primary border-e-foreground" />{name}</span>}
      actions={<><span className="me-3 hidden text-sm text-muted-foreground @xl/dial:inline">{plural(orders.filter((o) => { const s = stages.find((x) => x.id === o.stage); return s?.limit != null && o.waits > s.limit; }).length, 'late order')}</span><ThemeToggle className="size-10 rounded-full" /><Avatar name={user} size="md" /></>}>
      <h1 className="sr-only">{here.label}</h1>
      <div key={here.id} className="flex flex-col gap-6 px-4 pb-6 pt-1 transition-[opacity,translate] duration-(--dur-medium) starting:translate-x-6 starting:opacity-0 motion-reduce:transition-none @3xl/dial:h-full @3xl/dial:flex-row @3xl/dial:items-center @3xl/dial:gap-4 @3xl/dial:p-0 @3xl/dial:pe-4 @5xl/dial:gap-8 @5xl/dial:pe-8">
        <ul className="min-w-0 flex-1">{rows.map((o, k) => { const on = o === open; return (
          <li key={o.id} style={{ height: `${ROW}rem`, '--in': `${besideDial((k - (rows.length - 1) / 2) * ROW) + 1.25}rem` } as React.CSSProperties} className="flex items-center @3xl/dial:ms-(--in)">
            <button type="button" aria-pressed={on} onClick={() => { setPicked(o.id); ticket.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }} className={cn('flex h-16 w-full min-w-0 items-center gap-3.5 rounded-full p-2 pe-6 text-start outline-none transition-colors duration-(--dur-base) focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background', on ? 'bg-[color-mix(in_oklab,var(--primary)_92%,black)] text-white dark:bg-[color-mix(in_oklab,var(--primary)_78%,black)]' : 'bg-secondary hover:bg-accent')}>
              <span className={cn('grid size-12 shrink-0 place-items-center rounded-full text-center text-xs font-semibold leading-tight tabular-nums', late(o) ? 'bg-[color-mix(in_oklab,var(--destructive)_85%,black)] text-white' : 'bg-background text-foreground')}>{late(o) ? <span>Late<br />{o.waits < 24 ? `${o.waits} h` : `${Math.round(o.waits / 24)} d`}</span> : o.waits < 24 ? `${o.waits} h` : `${Math.round(o.waits / 24)} d`}</span>
              <span className="min-w-0 flex-1"><span className="block truncate text-[15px] font-semibold tracking-tight">{o.customer}</span><span className={cn('block truncate text-xs', !on && 'text-muted-foreground')}>{o.lines.map((l) => `${l.qty} ${l.item.toLowerCase()}`).join(', ')}</span></span>
              <span className="shrink-0 text-[15px] font-semibold tabular-nums @3xl/dial:hidden @5xl/dial:inline">{formatCurrency(worth(o))}</span>
            </button>
          </li>
        ); })}
          {!list.length && <li className="py-10 text-center text-sm text-muted-foreground @3xl/dial:ms-[24rem] @3xl/dial:text-start">No orders here.</li>}
          {list.length > SHOWN && <li className="flex items-center justify-end gap-1.5 pt-2 text-xs text-muted-foreground @3xl/dial:absolute @3xl/dial:end-8 @3xl/dial:top-2 @3xl/dial:pt-0"><span className="me-1 tabular-nums">{start + 1} to {start + rows.length} of {list.length}</span>{step(-SHOWN, 'Earlier orders', <ChevronUpIcon />, start === 0)}{step(SHOWN, 'Later orders', <ChevronDownIcon />, start + SHOWN >= list.length)}</li>}
        </ul>
        {open && (
          <section ref={ticket} aria-label={`Order ${open.id}`} className="flex shrink-0 flex-col rounded-[2rem] bg-[color-mix(in_oklab,var(--primary)_10%,var(--background))] p-6 @3xl/dial:min-h-[30rem] @3xl/dial:w-60 @5xl/dial:w-72 @6xl/dial:w-80">
            <p className="text-xs text-muted-foreground">{open.id}</p>
            <h2 className="mt-1 text-2xl font-semibold leading-7 tracking-tight">{open.customer}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{open.place}</p>
            <ul className="mt-6 grid gap-3">{open.lines.map((l) => <li key={l.item} className="flex items-center gap-3 text-sm"><span className="grid size-9 shrink-0 place-items-center rounded-full bg-background font-semibold tabular-nums">{l.qty}</span><span className="min-w-0 flex-1 truncate">{l.item}</span><span className="tabular-nums">{formatCurrency(l.qty * l.price)}</span></li>)}</ul>
            <div className="mt-auto pt-8">
              <p className="text-4xl font-semibold tracking-[-0.04em]">{formatCurrency(worth(open))}</p>
              <p className={cn('mt-1 text-sm', late(open) ? 'font-medium text-destructive' : 'text-muted-foreground')}>{open.waits ? `${late(open) ? 'Late, here for' : 'Here for'} ${wait(open.waits)}` : 'Just arrived here'}</p>
              {to && here.next && <Button shape="pill" size="lg" className="mt-5 w-full justify-between" onClick={() => send(open)}>{here.next}<ArrowRightIcon className="rtl:-scale-x-100" /></Button>}
            </div>
          </section>
        )}
      </div>
    </DialShell>
  );
}

const goods = [['Desk lamp', 2400], ['Wool blanket', 3100], ['Oak stool', 4600], ['Tea set', 1850], ['Wall clock', 2950], ['Linen cushion', 900]] as const;
const buyers = 'Orla Finch,Tariq Aziz,Meera Joshi,Hugo Lind,Priya Nair,Sam Okoro,Lena Vogt,Arun Bhat,Cleo Marsh,Dina Rossi,Felix Tan,Gauri Kale,Ines Prado,Jay Mehta,Kiran Rao,Lara Quinn,Milo Hart,Nadia Khan,Omar Said,Pooja Iyer,Ravi Sen,Sofia Cruz,Tom Reed,Uma Das,Vera Holm,Will Shaw,Yara Haddad,Zubin Shah'.split(',');
const places = ['Bandra, Mumbai', 'Koregaon Park, Pune', 'Indiranagar, Bengaluru', 'Panaji, Goa', 'Salt Lake, Kolkata'];
const demoOrders: readonly WheelOrder[] = buyers.map((customer, k) => {
  const stage = [...'npprrdnpwwdpwrpdwbpdnwrwdpwb'][k]!, id = { n: 'new', p: 'packing', r: 'ready', w: 'road', d: 'done', b: 'back' }[stage]!, a = goods[k % 6]!, b = goods[(k * 5 + 2) % 6]!;
  return { id: `PC-${2210 + k * 7}`, customer, place: places[k % 5]!, stage: id, waits: { new: 1 + (k % 5), packing: 1 + ((k * 3) % 8), ready: 2 + ((k * 5) % 13), road: 6 + ((k * 11) % 52), done: 5 + k, back: 20 + k }[id]!, lines: a === b ? [{ item: a[0], qty: 1 + (k % 3), price: a[1] }] : [{ item: a[0], qty: 1 + (k % 3), price: a[1] }, { item: b[0], qty: 1 + (k % 2), price: b[1] }] };
});

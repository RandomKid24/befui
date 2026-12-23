'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { FloatingPanel, FloatingStage, type StageSize } from '@/components/ui/floating-stage';
import { formatCurrency } from '@/components/ui/format';
import { CallIcon, CheckIcon, ClockIcon, MailIcon } from '@/components/ui/icons';
import { Segmented } from '@/components/ui/segmented';
import { Toaster, toast } from '@/components/ui/toast';
import { cn } from '@/lib/utils';

// Demo data: swap for your API. Today is 12 January. `late` is days past the due date (below 0: not due yet), `promised` the week they said they would pay.
export type Invoice = { id: string; who: string; what: string; amount: number; late: number; reminded: number; today?: boolean; promised?: number };
const START: Invoice[] = [
  { id: 'INV-871', who: 'Tarang Hotels', what: '140 bedside lamps', amount: 320_000, late: 41, reminded: 3 },
  { id: 'INV-884', who: 'Orbit Labs', what: 'Lab benches', amount: 185_000, late: 26, reminded: 2 },
  { id: 'INV-890', who: 'Peak Dental', what: 'Reception desk', amount: 96_000, late: 18, reminded: 1 },
  { id: 'INV-893', who: 'Kite Studio', what: 'Hot desks', amount: 110_000, late: 12, reminded: 1, promised: 1 },
  { id: 'INV-902', who: 'Nova Interiors', what: 'Chairs, first floor', amount: 240_000, late: 5, reminded: 0 },
  { id: 'INV-911', who: 'Mint Cafe', what: 'Counter stools', amount: 48_000, late: -4, reminded: 0 },
  { id: 'INV-917', who: 'Harbour House', what: 'Lobby sofas', amount: 142_000, late: -15, reminded: 0 },
];
const WEEKS = ['16 Jan', '23 Jan', '30 Jan', '6 Feb', '13 Feb', '20 Feb'];
const OUT = [120_000, 80_000, 940_000, 60_000, 90_000, 70_000]; // what must be paid each week; salaries go out in the third
const PAYDAY = 2, BANK = 610_000;

/** Money left at the end of each week. Only paid and promised money counts, never hope. */
export function cash(invoices: Invoice[], bank = BANK) {
  let left = bank;
  return OUT.map((out, w) => (left += invoices.reduce((n, i) => n + (i.promised === w ? i.amount : 0), 0) - out));
}
/** The fewest late invoices, largest first, that would close a gap. All of them if even that is not enough. */
export function worthChasing(invoices: Invoice[], gap: number) {
  const list: Invoice[] = [];
  for (const i of invoices.filter((x) => x.late > 0 && x.promised === undefined).sort((a, b) => b.amount - a.amount)) { if (gap <= 0) break; list.push(i); gap -= i.amount; }
  return list;
}
/** Kind for a week, firm for a month, then pick up the phone. A promise is left alone. */
export const nextStep = (i: Invoice) => (i.promised !== undefined || i.late <= 0 ? 'wait' : i.late <= 7 ? 'kind' : i.late <= 30 ? 'firm' : 'call');
const DO = { wait: 'Remind them anyway', kind: 'Send a kind reminder', firm: 'Send a firm reminder', call: 'I called them' };

const money = (n: number) => formatCurrency(n, { compact: true });
const when = (n: number) => (n > 0 ? `${n} days late` : n === 0 ? 'Due today' : `Due in ${-n} days`);
const HATCH = 'bg-[repeating-linear-gradient(135deg,currentColor_0_2px,transparent_2px_7px)]';

export default function InvoiceDeck() {
  const [list, setList] = React.useState(START);
  const [bank, setBank] = React.useState(BANK);
  const [front, setFront] = React.useState(START[0]!.id);
  const weeks = cash(list, bank);
  const short = Math.max(0, -weeks[PAYDAY]!);
  const chase = worthChasing(list, short);
  const top = list.find((i) => i.id === front) ?? list[0];
  const deck = top ? [top, ...list.filter((i) => i !== top)] : [];
  const edit = (id: string, f: Partial<Invoice>) => setList((l) => l.map((i) => (i.id === id ? { ...i, ...f } : i)));
  const paid = (i: Invoice) => {
    const before = list;
    setList(list.filter((x) => x !== i)); setBank(bank + i.amount);
    toast.success(`${i.who} paid ${money(i.amount)}`, undefined, { action: { label: 'Undo', onClick: () => { setList(before); setBank(bank); setFront(i.id); } } });
  };

  // One point of view for everything: a card `t` deep (0 front, 1 back) is `s` times as wide and that much closer to the horizon. Words keep their size.
  const scene = ({ width, height, floating }: StageSize) => {
    const w = floating ? Math.min(440, width * 0.34) : width - 24, far = floating ? 0.9 : 0.25;
    const y0 = floating ? height - 318 : 290, y1 = floating ? 112 : 12, back = 1 / (1 + far);
    const horizon = (y1 - y0 * back) / (1 - back);
    const spot = (k: number) => { const s = 1 / (1 + (k / Math.max(1, START.length - 1)) * far); return { w: w * s, y: horizon + (y0 - horizon) * s }; };
    return (
      <div className="absolute inset-0 text-primary-foreground">
        {floating && (
          <svg aria-hidden className="absolute inset-0 size-full stroke-current opacity-20" fill="none">
            {[-7, -5, -3, -1, 1, 3, 5, 7].map((n) => <line key={n} x1={width / 2} y1={horizon} x2={width / 2 + n * w * 0.5 * ((height - horizon) / (y0 - horizon))} y2={height} />)}
            {START.map((_, k) => <line key={k} x1={0} x2={width} y1={spot(k).y} y2={spot(k).y} />)}
          </svg>
        )}
        <ol aria-label="Unpaid invoices, the one in front is open">
          {deck.map((i, k) => {
            const p = spot(k), open = k === 0;
            return (
              <li key={i.id} className="absolute start-1/2 -translate-x-1/2 rounded-xl border bg-card text-card-foreground shadow-lg transition-[top,width] duration-(--dur-slow) ease-(--ease-out)" style={{ top: p.y, width: p.w, zIndex: 20 - k, height: open ? undefined : spot(k - 1).y - p.y + 60, backgroundColor: `color-mix(in oklab, var(--card) ${100 - k * 5}%, var(--primary))` }}>
                {floating && <span className={cn('absolute end-full top-2 whitespace-nowrap pe-3 text-[13px] tabular-nums text-primary-foreground', open && 'font-semibold')}>{when(i.late)}</span>}
                <button type="button" aria-expanded={open} aria-label={`${i.who}, ${money(i.amount)}, ${when(i.late)}${i.promised !== undefined ? `, promised for ${WEEKS[i.promised]}` : ''}`} onClick={() => setFront(i.id)} className={cn('flex w-full items-center gap-2 rounded-xl px-4 text-start text-[13px] outline-none focus-visible:ring-2 focus-visible:ring-ring', open ? 'cursor-default pt-4' : 'py-1.5')}>
                  <span className={cn('min-w-0 flex-1 truncate font-semibold', open && 'text-base')}>{i.who}</span>
                  {!floating && !open && <span className="text-xs">{when(i.late)}</span>}
                  {i.promised !== undefined && !open && <ClockIcon className="size-3.5 text-success" />}
                  <span className={cn('tabular-nums', open && 'text-muted-foreground')}>{open ? i.id : money(i.amount)}</span>
                </button>
                {open && (
                  <div className="animate-[fade-in_var(--dur-medium)_var(--ease-out)_both] px-4 pb-4">
                    <p className="mt-1 text-5xl font-semibold tracking-tighter tabular-nums">{formatCurrency(i.amount)}</p>
                    <p className="mt-2 text-[13px] text-muted-foreground">{i.what}. <span className={cn(i.late > 0 && 'font-medium text-destructive')}>{when(i.late)}</span>, {i.reminded ? `reminded ${i.reminded === 1 ? 'once' : `${i.reminded} times`}` : 'no reminder yet'}.</p>
                    <p className="mb-1.5 mt-4 text-[13px] font-medium">When did they promise to pay?</p>
                    <Segmented className="flex w-full [&_button]:flex-1 [&_button]:justify-center [&_button]:whitespace-nowrap [&_button]:px-1" value={String(i.promised ?? 'no')} onValueChange={(v) => edit(i.id, { promised: v === 'no' ? undefined : Number(v) })} options={[{ value: 'no', label: 'No date' }, ...WEEKS.slice(0, 3).map((label, w) => ({ value: String(w), label }))]} />
                    <div className="mt-4 grid grid-cols-[1fr_auto] gap-2">
                      <Button disabled={i.today} variant={nextStep(i) === 'wait' ? 'outline' : 'primary'} onClick={() => edit(i.id, { reminded: i.reminded + 1, today: true })}>{i.today ? <><CheckIcon />Done today</> : <>{nextStep(i) === 'call' ? <CallIcon /> : <MailIcon />}{DO[nextStep(i)]}</>}</Button>
                      <Button variant="outline" onClick={() => paid(i)}>It is paid</Button>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
        {!deck.length && <p className="absolute inset-x-0 top-1/2 text-center text-lg font-semibold">Everyone has paid. Nothing to chase.</p>}
      </div>
    );
  };

  const wing = 'dark rounded-2xl bg-background [color-scheme:dark] @5xl/stage:transition-[transform,box-shadow] duration-(--dur-slow) ease-(--ease-out) hover:@5xl/stage:[transform:none] focus-within:@5xl/stage:[transform:none] motion-reduce:@5xl/stage:[transform:none]';
  const most = Math.max(...weeks.map(Math.abs), 1);
  return (
    <>
      <Toaster />
      <FloatingStage height={800} sceneClassName="h-[39.5rem]" className="rounded-2xl border bg-primary" backdrop={scene}>
        <FloatingPanel bare at="top" width={760} className="-order-1 pt-5 text-primary-foreground @5xl/stage:pt-3 @5xl/stage:text-center">
          <h1 className="text-balance text-3xl font-semibold tracking-tight">{short ? `Salaries on 30 January are ${money(short)} short` : 'Salaries on 30 January are covered'}</h1>
        </FloatingPanel>

        <FloatingPanel title="Money in the bank" note="At the end of each week" x="1.75rem" y="11rem" style={{ '--panel-w': 'min(19rem, 22%)' } as React.CSSProperties} className={cn(wing, '@5xl/stage:[transform:perspective(900px)_rotateY(16deg)]')}>
          <p className="text-4xl font-semibold tracking-tight tabular-nums">{money(bank)}</p>
          <p className="text-[13px] text-muted-foreground">today</p>
          <ul className="mt-5 grid gap-1.5 text-[13px]">
            {weeks.map((n, w) => (
              <li key={w} className="grid grid-cols-[3.25rem_1fr_3.25rem] items-center gap-2">
                <span className={cn('tabular-nums', w === PAYDAY ? 'font-semibold' : 'text-muted-foreground')}>{WEEKS[w]}</span>
                <span aria-hidden className="block h-7"><span className={cn('block h-full rounded-sm transition-[width] duration-(--dur-slow) ease-out', n < 0 ? cn(HATCH, 'text-destructive') : 'bg-primary')} style={{ width: `${Math.max(2, (Math.abs(n) / most) * 100)}%` }} /></span>
                <span className={cn('text-end font-medium tabular-nums', n < 0 && 'text-destructive')}>{money(n)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 border-t pt-3 text-[13px] text-muted-foreground">Salaries of {money(OUT[PAYDAY]!)} go out on 30 January. Only paid and promised money is counted.</p>
        </FloatingPanel>

        <FloatingPanel title={short ? 'Chase these first' : 'Nothing urgent'} note={short ? 'The fewest that close the gap' : 'Payday is safe'} x="calc(100% - 1.75rem - min(19rem, 22%))" y="11rem" style={{ '--panel-w': 'min(19rem, 22%)' } as React.CSSProperties} className={cn(wing, '@5xl/stage:[transform:perspective(900px)_rotateY(-16deg)]')}>
          {short ? (
            <>
              <ul className="-mx-2 grid gap-0.5">
                {chase.map((i) => <li key={i.id}><button type="button" aria-pressed={i === top} onClick={() => setFront(i.id)} className="w-full rounded-md px-2 py-2 text-start outline-none transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-secondary"><span className="block text-2xl font-semibold tracking-tight tabular-nums">{money(i.amount)}</span><span className="flex justify-between gap-2 text-[13px]"><span className="truncate">{i.who}</span><span className="shrink-0 text-muted-foreground">{i.late} days</span></span></button></li>)}
              </ul>
              <p className="mt-3 border-t pt-3 text-[13px] text-muted-foreground">{chase.reduce((n, i) => n + i.amount, 0) >= short ? `A promise from ${chase.length === 1 ? 'this one' : `these ${chase.length}`} is enough.` : 'Even all of them are not enough. Look at what can be paid later.'}</p>
            </>
          ) : <p className="text-[13px] text-muted-foreground">{money(weeks[PAYDAY]!)} is left after salaries. Keep an eye on the ones that promised a date.</p>}
        </FloatingPanel>
      </FloatingStage>
    </>
  );
}

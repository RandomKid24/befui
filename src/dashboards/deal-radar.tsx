'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { FloatingPanel, FloatingStage } from '@/components/ui/floating-stage';
import { formatCurrency } from '@/components/ui/format';
import { CalendarIcon, CallIcon, CheckIcon, SnowflakeIcon } from '@/components/ui/icons';
import { Segmented } from '@/components/ui/segmented';
import { Toaster, toast } from '@/components/ui/toast';
import { cn } from '@/lib/utils';

// Demo data: swap for your API. `days` until it should close, `quiet` days since anyone spoke to them, `odds` for its stage.
export type Deal = { id: string; who: string; what: string; rep: number; value: number; days: number; quiet: number; stage: string; odds: number; next: string };
const REPS = ['Asha', 'Joel', 'Zoya', 'Ravi'];
const DEALS: Deal[] = [
  { id: 'nova', who: 'Nova Interiors', what: 'Chairs for 3 floors', rep: 0, value: 1_840_000, days: 5, quiet: 1, stage: 'Contract', odds: 0.9, next: 'Waiting for their signature' },
  { id: 'peak', who: 'Peak Dental', what: 'Reception fit-out', rep: 0, value: 620_000, days: 24, quiet: 18, stage: 'Quote sent', odds: 0.5, next: 'Ask if the quote reached the right person' },
  { id: 'orbit', who: 'Orbit Labs', what: 'Lab benches', rep: 0, value: 2_350_000, days: 47, quiet: 4, stage: 'Visit done', odds: 0.3, next: 'Send the drawings' },
  { id: 'tarang', who: 'Tarang Hotels', what: '140 rooms', rep: 1, value: 5_200_000, days: 38, quiet: 3, stage: 'Quote sent', odds: 0.5, next: 'Meet the owner on Thursday' },
  { id: 'mint', who: 'Mint Cafe', what: 'Two new shops', rep: 1, value: 480_000, days: 11, quiet: 2, stage: 'Contract', odds: 0.9, next: 'Confirm the delivery date' },
  { id: 'lotus', who: 'Lotus School', what: 'Library', rep: 1, value: 1_150_000, days: 25, quiet: 22, stage: 'Quote sent', odds: 0.5, next: 'Call the principal' },
  { id: 'kite', who: 'Kite Studio', what: 'Hot desks', rep: 2, value: 760_000, days: 8, quiet: 6, stage: 'Contract', odds: 0.9, next: 'Answer the question about warranty' },
  { id: 'harbour', who: 'Harbour House', what: 'Lobby', rep: 2, value: 1_420_000, days: 29, quiet: 5, stage: 'Visit done', odds: 0.3, next: 'Send the quote' },
  { id: 'fern', who: 'Fernway', what: 'Meeting rooms', rep: 2, value: 980_000, days: 54, quiet: 31, stage: 'First talk', odds: 0.1, next: 'Find out who decides' },
  { id: 'atlas', who: 'Atlas Bank', what: 'Six branches', rep: 3, value: 3_900_000, days: 22, quiet: 2, stage: 'Quote sent', odds: 0.5, next: 'Answer the price question' },
  { id: 'sage', who: 'Sage Clinic', what: 'Waiting room', rep: 3, value: 340_000, days: 14, quiet: 16, stage: 'Contract', odds: 0.9, next: 'Ask what is holding the signature' },
  { id: 'delta', who: 'Delta Gym', what: 'Lockers', rep: 3, value: 560_000, days: 43, quiet: 9, stage: 'First talk', odds: 0.1, next: 'Book a visit' },
];
const TARGET = 6_500_000, COLD = 14, FAR = 60;
const cold = (d: Deal) => d.quiet >= COLD;
/** The chance a deal closes: by its stage, and half that once nobody has spoken for two weeks. */
export const chance = (d: Deal) => (cold(d) ? d.odds / 2 : d.odds);
/** What the next `days` should bring in. */
export const forecast = (deals: Deal[], days = 30) => Math.round(deals.filter((d) => d.days <= days).reduce((n, d) => n + d.value * chance(d), 0));

const money = (n: number) => formatCurrency(n, { compact: true });
const C = 360, R0 = 54, R1 = 318; // centre, then the inner and outer ring
const reach = (days: number) => R0 + (Math.min(FAR, Math.max(0, days)) / FAR) * (R1 - R0);
const size = (d: Deal) => 13 + Math.sqrt(d.value / 5_200_000) * 27;
const polar = (r: number, deg: number) => [C + r * Math.cos((deg * Math.PI) / 180), C + r * Math.sin((deg * Math.PI) / 180)] as const;
/** Deals of one rep spread over a quarter of the circle, in a fixed place, so a deal only ever moves in or out. */
const angle = (d: Deal) => { const own = DEALS.filter((x) => x.rep === d.rep); return -90 + d.rep * 90 + ((own.findIndex((x) => x.id === d.id) + 0.5) / own.length) * 90; };
const when = (days: number) => (days === 0 ? 'today' : days === 1 ? 'tomorrow' : `in ${days} days`);
const arc = (r: number, part: number) => { const end = -90 + Math.min(0.9999, part) * 360; const [x1, y1] = polar(r, -90), [x2, y2] = polar(r, end); return `M${x1} ${y1}A${r} ${r} 0 ${part > 0.5 ? 1 : 0} 1 ${x2} ${y2}`; };

export default function DealRadar() {
  const [deals, setDeals] = React.useState(DEALS);
  const [picked, setPicked] = React.useState('lotus');
  const [show, setShow] = React.useState('all');
  const svg = React.useRef<SVGSVGElement>(null);
  const drag = React.useRef<string | null>(null);
  const open = deals.find((d) => d.id === picked) ?? deals[0];
  const sum = forecast(deals);
  const quiet = deals.filter(cold).sort((a, b) => b.value - a.value);
  const edit = (id: string, f: Partial<Deal>) => setDeals((ds) => ds.map((d) => (d.id === id ? { ...d, ...f } : d)));
  const seen = (d: Deal) => show === 'all' || (show === 'cold' ? cold(d) : d.days <= 30);
  const win = (d: Deal) => {
    const before = deals;
    setDeals(deals.filter((x) => x.id !== d.id));
    toast.success(`${d.who} is won, ${money(d.value)}`, undefined, { action: { label: 'Undo', onClick: () => { setDeals(before); setPicked(d.id); } } });
  };
  const pull = (e: React.PointerEvent) => {
    if (!drag.current || !svg.current) return;
    const b = svg.current.getBoundingClientRect();
    const k = 720 / b.width;
    const r = Math.hypot((e.clientX - b.left) * k - C, (e.clientY - b.top) * k - C);
    edit(drag.current, { days: Math.round(Math.min(1, Math.max(0, (r - R0) / (R1 - R0))) * FAR) });
  };

  const radar = (
    <div className="grid size-full place-items-center">
      <svg ref={svg} viewBox="0 0 720 720" className="block w-full max-w-[720px] @5xl/stage:w-[720px]" role="group" aria-label="Open deals. The closer to the middle, the sooner they close" onPointerMove={pull} onPointerUp={() => { drag.current = null; }} onPointerLeave={() => { drag.current = null; }}>
        {[60, 45, 30, 15].map((n) => <circle key={n} cx={C} cy={C} r={reach(n)} className={cn('stroke-foreground/15', n <= 30 ? 'fill-primary/[0.07]' : 'fill-foreground/[0.025]')} strokeDasharray={n === 30 ? undefined : '2 5'} />)}
        {REPS.map((name, i) => { const [x, y] = polar(R1 + 8, -90 + i * 90); const [tx, ty] = polar(R1 + 26, -45 + i * 90); return <g key={name}><line x1={C} y1={C} x2={x} y2={y} className="stroke-foreground/10" /><text x={tx} y={ty + 4} textAnchor={tx > C ? 'start' : 'end'} className="fill-foreground text-[14px] font-medium @max-2xl/stage:text-[24px]">{name}</text></g>; })}
        {[15, 30, 45, 60].map((n) => <text key={n} x={C + 5} y={C - reach(n) + 13} className="fill-muted-foreground text-[11px] @max-2xl/stage:hidden">{n} days</text>)}
        {/* the outer band fills up as the next 30 days reach the target */}
        <circle cx={C} cy={C} r={R1 + 10} fill="none" strokeWidth={5} className="stroke-foreground/10" />
        <path d={arc(R1 + 10, sum / TARGET)} fill="none" strokeWidth={5} strokeLinecap="round" className="stroke-primary" />
        <circle cx={C} cy={C} r={R0 - 14} className="fill-background stroke-foreground/25" />
        <text x={C} y={C + 5} textAnchor="middle" className="fill-foreground text-[13px] font-semibold">Today</text>
        {deals.map((d) => {
          const [x, y] = polar(reach(d.days), angle(d));
          const r = size(d), on = d.id === open?.id, inside = r > (cold(d) ? 25 : 20);
          return (
            <g key={d.id} role="button" tabIndex={seen(d) ? 0 : -1} aria-pressed={on} aria-disabled={!seen(d)} aria-label={`${d.who}, ${money(d.value)}, closes ${when(d.days)}${cold(d) ? `, nobody spoke to them for ${d.quiet} days` : ''}. Left and right arrows change the date`}
              onClick={() => setPicked(d.id)}
              onPointerDown={(e) => { setPicked(d.id); if (e.pointerType !== 'touch') { drag.current = d.id; e.preventDefault(); } }}
              onKeyDown={(e) => { const by = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (by) { e.preventDefault(); setPicked(d.id); edit(d.id, { days: Math.min(FAR, Math.max(0, d.days + by)) }); } if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setPicked(d.id); } }}
              className={cn('cursor-grab outline-none transition-opacity duration-(--dur-base) active:cursor-grabbing [&:focus-visible>.halo]:stroke-ring', !seen(d) && 'pointer-events-none opacity-15')}
              style={{ transform: `translate(${x}px, ${y}px)` }}>
              <circle r={r + 6} className={cn('halo fill-none stroke-2', on ? 'stroke-foreground' : 'stroke-transparent')} />
              <circle r={r} strokeWidth={1.5} strokeDasharray={cold(d) ? '4 3' : undefined} className={cold(d) ? 'fill-background stroke-warning' : 'fill-primary stroke-primary'} />
              {cold(d) && !inside && <SnowflakeIcon x={-7} y={-7} width={14} height={14} className="text-warning" />}
              {inside && <text textAnchor="middle" y={4} className={cn('text-[12px] font-semibold @max-2xl/stage:hidden', cold(d) ? 'fill-warning' : 'fill-primary-foreground')}>{money(d.value)}</text>}
              <text textAnchor="middle" y={r + 17} className={cn('fill-foreground stroke-background text-[12px] font-medium [paint-order:stroke] [stroke-width:4px]', on ? '@max-2xl/stage:translate-y-2 @max-2xl/stage:text-[26px]' : '@max-2xl/stage:hidden')}>{d.who}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );

  return (
    <>
      <Toaster />
      {/* always dark: deals glow against it in either theme */}
      <FloatingStage height={800} sceneClassName="min-h-[22rem] pt-2 @5xl/stage:pt-0" className="dark rounded-2xl border [color-scheme:dark]" backdrop={radar}>
        <FloatingPanel bare x="1.75rem" y="1.5rem" width={250} className="-order-1 pt-5 @5xl/stage:pt-0">
          <p className="text-[13px] text-muted-foreground">Next 30 days</p>
          <h1 className="mt-1 text-4xl font-semibold tracking-tight tabular-nums">{money(sum)}</h1>
          <p role="status" className="mt-1 text-[13px] text-muted-foreground">{sum >= TARGET ? `${money(sum - TARGET)} over the target of ${money(TARGET)}` : `${money(TARGET - sum)} short of the target of ${money(TARGET)}`}</p>
        </FloatingPanel>

        {open && (
          <FloatingPanel title={open.who} note={`${open.what}, with ${REPS[open.rep]}`} at="top-right" width={272}>
            <p className="text-3xl font-semibold tracking-tight tabular-nums">{money(open.value)}</p>
            <dl className="mt-3 grid gap-2 text-[13px]">
              <div className="flex justify-between"><dt className="text-muted-foreground">Stage</dt><dd>{open.stage}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">Closes</dt><dd className="tabular-nums">{when(open.days)}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">Last talk</dt><dd className={cn('tabular-nums', cold(open) && 'text-warning')}>{open.quiet ? `${open.quiet} days ago` : 'today'}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">Chance to win</dt><dd className="tabular-nums">{Math.round(chance(open) * 100)}%{cold(open) && ', halved'}</dd></div>
            </dl>
            <p className="mt-3 border-t pt-3 text-[13px]">{open.next}</p>
            <div className="mt-3 grid grid-cols-2 gap-2"><Button size="sm" onClick={() => edit(open.id, { quiet: 0 })} disabled={!open.quiet}><CallIcon />I called</Button><Button size="sm" variant="outline" onClick={() => win(open)}><CheckIcon />Won</Button></div>
          </FloatingPanel>
        )}

        <FloatingPanel title="Going cold" note={quiet.length ? 'Two weeks without a talk' : 'Everyone was spoken to'} at="bottom-left" width={272}>
          {quiet.length ? (
            <ul className="-mx-2">
              {quiet.map((d) => <li key={d.id}><button type="button" aria-pressed={d.id === picked} onClick={() => setPicked(d.id)} className="flex w-full items-center gap-2.5 rounded-md px-2 py-2 text-start text-[13px] outline-none hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-secondary"><SnowflakeIcon className="size-3.5 shrink-0 text-warning" /><span className="min-w-0 flex-1 truncate">{d.who}</span><span className="tabular-nums text-muted-foreground">{d.quiet} days</span></button></li>)}
            </ul>
          ) : <p className="text-[13px] text-muted-foreground">Nice. Nothing to rescue today.</p>}
        </FloatingPanel>

        <FloatingPanel at="bottom-right" width="auto" aria-label="Which deals to show" className="@5xl/stage:rounded-2xl" bodyClassName="!p-2">
          <Segmented value={show} onValueChange={setShow} options={[{ value: 'all', label: 'All deals' }, { value: 'soon', label: <><CalendarIcon className="size-3.5" />30 days</> }, { value: 'cold', label: <><SnowflakeIcon className="size-3.5" />Cold</> }]} />
        </FloatingPanel>
      </FloatingStage>
    </>
  );
}

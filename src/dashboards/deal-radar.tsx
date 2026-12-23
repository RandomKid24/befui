'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { FloatingPanel, FloatingStage, type StageSize } from '@/components/ui/floating-stage';
import { formatCurrency } from '@/components/ui/format';
import { CalendarIcon, CallIcon, CheckIcon, SnowflakeIcon } from '@/components/ui/icons';
import { Segmented } from '@/components/ui/segmented';
import { Toaster, toast } from '@/components/ui/toast';
import { cn } from '@/lib/utils';

/** `days` until it should close, `quiet` days since anyone spoke to them, `odds` to win at its stage (0 to 1), `next` the next step in words. */
export type Deal = { id: string; who: string; what: string; rep: string; value: number; days: number; quiet: number; stage: string; odds: number; next: string };
const DEALS: Deal[] = [
  { id: 'nova', who: 'Nova Interiors', what: 'Chairs for 3 floors', rep: 'Asha', value: 1_840_000, days: 5, quiet: 1, stage: 'Contract', odds: 0.9, next: 'Waiting for their signature' },
  { id: 'peak', who: 'Peak Dental', what: 'Reception fit-out', rep: 'Asha', value: 620_000, days: 24, quiet: 18, stage: 'Quote sent', odds: 0.5, next: 'Ask if the quote reached the right person' },
  { id: 'orbit', who: 'Orbit Labs', what: 'Lab benches', rep: 'Asha', value: 2_350_000, days: 47, quiet: 4, stage: 'Visit done', odds: 0.3, next: 'Send the drawings' },
  { id: 'tarang', who: 'Tarang Hotels', what: '140 rooms', rep: 'Joel', value: 5_200_000, days: 38, quiet: 3, stage: 'Quote sent', odds: 0.5, next: 'Meet the owner on Thursday' },
  { id: 'mint', who: 'Mint Cafe', what: 'Two new shops', rep: 'Joel', value: 480_000, days: 11, quiet: 2, stage: 'Contract', odds: 0.9, next: 'Confirm the delivery date' },
  { id: 'lotus', who: 'Lotus School', what: 'Library', rep: 'Joel', value: 1_150_000, days: 25, quiet: 22, stage: 'Quote sent', odds: 0.5, next: 'Call the principal' },
  { id: 'kite', who: 'Kite Studio', what: 'Hot desks', rep: 'Zoya', value: 760_000, days: 8, quiet: 6, stage: 'Contract', odds: 0.9, next: 'Answer the question about warranty' },
  { id: 'harbour', who: 'Harbour House', what: 'Lobby', rep: 'Zoya', value: 1_420_000, days: 29, quiet: 5, stage: 'Visit done', odds: 0.3, next: 'Send the quote' },
  { id: 'fern', who: 'Fernway', what: 'Meeting rooms', rep: 'Zoya', value: 980_000, days: 54, quiet: 31, stage: 'First talk', odds: 0.1, next: 'Find out who decides' },
  { id: 'atlas', who: 'Atlas Bank', what: 'Six branches', rep: 'Ravi', value: 3_900_000, days: 22, quiet: 2, stage: 'Quote sent', odds: 0.5, next: 'Answer the price question' },
  { id: 'sage', who: 'Sage Clinic', what: 'Waiting room', rep: 'Ravi', value: 340_000, days: 14, quiet: 16, stage: 'Contract', odds: 0.9, next: 'Ask what is holding the signature' },
  { id: 'delta', who: 'Delta Gym', what: 'Lockers', rep: 'Ravi', value: 560_000, days: 43, quiet: 9, stage: 'First talk', odds: 0.1, next: 'Book a visit' },
];
const TARGET = 6_500_000, COLD = 14, FAR = 60, DRAWN = 40; // at most 40 bubbles, the largest
const cold = (d: Deal) => d.quiet >= COLD;
/** The chance a deal closes: by its stage, and half that once nobody has spoken for two weeks. */
export const chance = (d: Deal) => (cold(d) ? d.odds / 2 : d.odds);
/** What the next `days` should bring in. */
export const forecast = (deals: Deal[], days = 30) => Math.round(deals.filter((d) => d.days <= days).reduce((n, d) => n + d.value * chance(d), 0));

const money = (n: number) => formatCurrency(n, { compact: true });
const C = 360, R0 = 54, R1 = 318; // centre, then the inner and outer ring
const reach = (days: number) => R0 + (Math.min(FAR, Math.max(0, days)) / FAR) * (R1 - R0);
const polar = (r: number, deg: number) => [C + r * Math.cos((deg * Math.PI) / 180), C + r * Math.sin((deg * Math.PI) / 180)] as const;
/** Where every deal sits: each rep has an equal slice, and a deal keeps its angle in it, so it only ever moves in or out. With many deals the bubbles shrink, and deals that close together sit apart. */
export function layout(deals: Deal[]) {
  const drawn = deals.length > DRAWN ? [...deals].sort((a, b) => b.value - a.value).slice(0, DRAWN) : deals;
  const reps = [...new Set(deals.map((d) => d.rep))], slice = 360 / (reps.length || 1), top = Math.max(1, ...drawn.map((d) => d.value));
  const crowd = Math.min(1, Math.sqrt(12 / (drawn.length || 1)));
  const spots = new Map(reps.flatMap((rep, i) => {
    let own = drawn.filter((d) => d.rep === rep);
    if (own.length > 4) { own = own.sort((a, b) => a.days - b.days); const hop = Math.ceil(own.length / 3); own = Array.from({ length: hop }, (_, k) => own.filter((_, n) => n % hop === k)).flat(); }
    return own.map((d, k) => [d.id, { deg: -90 + (i + (k + 0.5) / own.length) * slice, r: (13 + Math.sqrt(d.value / top) * 27) * crowd }] as const);
  }));
  return { reps, slice, spots };
}
const when = (days: number) => (days < 0 ? `${-days} ${days === -1 ? 'day' : 'days'} ago` : days === 0 ? 'today' : days === 1 ? 'tomorrow' : `in ${days} days`);
const arc = (r: number, part: number) => { const end = -90 + Math.min(0.9999, part) * 360; const [x1, y1] = polar(r, -90), [x2, y2] = polar(r, end); return `M${x1} ${y1}A${r} ${r} 0 ${part > 0.5 ? 1 : 0} 1 ${x2} ${y2}`; };

/** Wants every open deal, one row each. Pass [] while loading; a new array replaces what was changed on screen. */
export default function DealRadar({ deals: given = DEALS, target = TARGET, onMove, onCalled, onWon }: {
  deals?: Deal[];
  /** What the next 30 days should bring in. */
  target?: number;
  /** A deal was dragged, or moved with the arrow keys, to close in `days` days. */
  onMove?: (id: string, days: number) => void;
  onCalled?: (id: string) => void;
  /** `won` is false when it is undone. */
  onWon?: (id: string, won: boolean) => void;
}) {
  const [deals, setDeals] = React.useState(given);
  const [seen, setSeen] = React.useState(given);
  if (seen !== given) { setSeen(given); setDeals(given); }
  const { reps, slice, spots } = React.useMemo(() => layout(given), [given]);
  const [picked, setPicked] = React.useState(() => [...given].filter(cold).sort((a, b) => b.value - a.value)[0]?.id ?? '');
  const [show, setShow] = React.useState('all');
  const svg = React.useRef<SVGSVGElement>(null);
  const drag = React.useRef<{ id: string; x: number; y: number; days?: number } | null>(null);
  const open = deals.find((d) => d.id === picked) ?? deals[0];
  const sum = forecast(deals);
  const quiet = deals.filter(cold).sort((a, b) => b.value - a.value);
  const edit = (id: string, f: Partial<Deal>) => setDeals((ds) => ds.map((d) => (d.id === id ? { ...d, ...f } : d)));
  const lit = (d: Deal) => show === 'all' || (show === 'cold' ? cold(d) : d.days <= 30);
  const win = (d: Deal) => {
    const before = deals;
    setDeals(deals.filter((x) => x.id !== d.id));
    onWon?.(d.id, true);
    toast.success(`${d.who} is won, ${money(d.value)}`, undefined, { action: { label: 'Undo', onClick: () => { setDeals(before); setPicked(d.id); onWon?.(d.id, false); } } });
  };
  const pull = (e: React.PointerEvent) => {
    const at = drag.current;
    if (!at || !svg.current || (at.days === undefined && Math.hypot(e.clientX - at.x, e.clientY - at.y) < 4)) return; // a click is not a move
    const b = svg.current.getBoundingClientRect();
    const k = 720 / b.width;
    const r = Math.hypot((e.clientX - b.left) * k - C, (e.clientY - b.top) * k - C);
    at.days = Math.round(Math.min(1, Math.max(0, (r - R0) / (R1 - R0))) * FAR);
    edit(at.id, { days: at.days });
  };
  const drop = () => { const at = drag.current; drag.current = null; if (at?.days !== undefined) onMove?.(at.id, at.days); };
  // with many deals only the names that have room are written; the picked one always is
  const boxes: number[][] = [];
  const named = new Set(deals.filter((d) => spots.has(d.id)).sort((a, b) => Number(b.id === open?.id) - Number(a.id === open?.id) || b.value - a.value).filter((d) => {
    const { deg, r } = spots.get(d.id)!, [x, y] = polar(reach(d.days), deg), half = d.who.length * 3.4;
    const box = [x - half, y + r + 6, x + half, y + r + 22];
    const free = given.length <= 12 || d.id === open?.id || ![...boxes, ...deals.flatMap((o) => { const s = spots.get(o.id); if (!s || o.id === d.id) return []; const [ox, oy] = polar(reach(o.days), s.deg); return [[ox - s.r, oy - s.r, ox + s.r, oy + s.r]]; })].some((b) => box[0]! < b[2]! && b[0]! < box[2]! && box[1]! < b[3]! && b[1]! < box[3]!);
    if (free) boxes.push(box);
    return free;
  }).map((d) => d.id));

  const radar = ({ width }: StageSize) => (
    <div className="grid size-full place-items-center">
      <svg ref={svg} viewBox="0 0 720 720" className="block w-full max-w-[720px] @5xl/stage:w-[720px]" role="group" aria-label="Open deals. The closer to the middle, the sooner they close" onPointerMove={pull} onPointerUp={drop} onPointerLeave={drop}>
        {[60, 45, 30, 15].map((n) => <circle key={n} cx={C} cy={C} r={reach(n)} className={cn('stroke-foreground/15', n <= 30 ? 'fill-primary/[0.07]' : 'fill-foreground/[0.025]')} strokeDasharray={n === 30 ? undefined : '2 5'} />)}
        {reps.map((name, i) => { const [x, y] = polar(R1 + 8, -90 + i * slice); const [tx, ty] = polar(R1 + 26, -90 + (i + 0.5) * slice); const long = name.length * (width < 672 ? 13 : 7.5), start = tx > C; return <g key={name}><line x1={C} y1={C} x2={x} y2={y} className="stroke-foreground/10" /><text x={start ? Math.min(tx, 716 - long) : Math.max(tx, 4 + long)} y={ty + 4} textAnchor={start ? 'start' : 'end'} className="fill-foreground stroke-background [paint-order:stroke] [stroke-width:4px] text-[14px] font-medium @max-2xl/stage:text-[24px]">{name}</text></g>; })}
        {[15, 30, 45, 60].map((n) => <text key={n} x={C + 5} y={C - reach(n) + 13} className="fill-muted-foreground text-[11px] @max-2xl/stage:hidden">{n} days</text>)}
        {/* the outer band fills up as the next 30 days reach the target */}
        <circle cx={C} cy={C} r={R1 + 10} fill="none" strokeWidth={5} className="stroke-foreground/10" />
        <path d={arc(R1 + 10, target > 0 ? sum / target : 1)} fill="none" strokeWidth={5} strokeLinecap="round" className="stroke-primary" />
        <circle cx={C} cy={C} r={R0 - 14} className="fill-background stroke-foreground/25" />
        <text x={C} y={C + 5} textAnchor="middle" className="fill-foreground text-[13px] font-semibold">Today</text>
        {deals.map((d) => {
          const spot = spots.get(d.id);
          if (!spot) return null;
          const [x, y] = polar(reach(d.days), spot.deg);
          const r = spot.r, on = d.id === open?.id, inside = r > (cold(d) ? 25 : 20);
          return (
            <g key={d.id} role="button" tabIndex={lit(d) ? 0 : -1} aria-pressed={on} aria-disabled={!lit(d)} aria-label={`${d.who}, ${money(d.value)}, closes ${when(d.days)}${cold(d) ? `, nobody spoke to them for ${d.quiet} days` : ''}. Left and right arrows change the date`}
              onClick={() => setPicked(d.id)}
              onPointerDown={(e) => { setPicked(d.id); if (e.pointerType !== 'touch') { drag.current = { id: d.id, x: e.clientX, y: e.clientY }; e.preventDefault(); } }}
              onKeyDown={(e) => { const by = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (by) { e.preventDefault(); setPicked(d.id); const days = Math.min(FAR, Math.max(0, d.days + by)); edit(d.id, { days }); onMove?.(d.id, days); } if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setPicked(d.id); } }}
              className={cn('cursor-grab outline-none transition-opacity duration-(--dur-base) active:cursor-grabbing [&:focus-visible>.halo]:stroke-ring', !lit(d) && 'pointer-events-none opacity-15')}
              style={{ transform: `translate(${x}px, ${y}px)` }}>
              <circle r={r + 6} className={cn('halo fill-none stroke-2', on ? 'stroke-foreground' : 'stroke-transparent')} />
              <circle r={r} strokeWidth={1.5} strokeDasharray={cold(d) ? '4 3' : undefined} className={cold(d) ? 'fill-background stroke-warning' : 'fill-primary stroke-primary'} />
              {cold(d) && !inside && <SnowflakeIcon x={-7} y={-7} width={14} height={14} className="text-warning" />}
              {inside && <text textAnchor="middle" y={4} className={cn('text-[12px] font-semibold @max-2xl/stage:hidden', cold(d) ? 'fill-warning' : 'fill-primary-foreground')}>{money(d.value)}</text>}
              {named.has(d.id) && <text textAnchor="middle" y={r + 17} className={cn('fill-foreground stroke-background text-[12px] font-medium [paint-order:stroke] [stroke-width:4px]', on ? '@max-2xl/stage:translate-y-2 @max-2xl/stage:text-[26px]' : '@max-2xl/stage:hidden')}>{d.who}</text>}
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
          <p role="status" className="mt-1 text-[13px] text-muted-foreground">{!deals.length ? 'No open deals yet' : sum >= target ? `${money(sum - target)} over the target of ${money(target)}` : `${money(target - sum)} short of the target of ${money(target)}`}</p>
          {given.length > DRAWN && <p className="mt-1 text-[13px] text-muted-foreground">The {DRAWN} largest deals are drawn. {given.length - DRAWN} smaller ones still count.</p>}
        </FloatingPanel>

        {open && (
          <FloatingPanel title={open.who} note={`${open.what}, with ${open.rep}`} at="top-right" width={272}>
            <p className="text-3xl font-semibold tracking-tight tabular-nums">{money(open.value)}</p>
            <dl className="mt-3 grid gap-2 text-[13px]">
              <div className="flex justify-between"><dt className="text-muted-foreground">Stage</dt><dd>{open.stage}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">Closes</dt><dd className="tabular-nums">{when(open.days)}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">Last talk</dt><dd className={cn('tabular-nums', cold(open) && 'text-warning')}>{open.quiet ? when(-open.quiet) : 'today'}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">Chance to win</dt><dd className="tabular-nums">{Math.round(chance(open) * 100)}%{cold(open) && ', halved'}</dd></div>
            </dl>
            <p className="mt-3 border-t pt-3 text-[13px]">{open.next}</p>
            <div className="mt-3 grid grid-cols-2 gap-2"><Button size="sm" onClick={() => { edit(open.id, { quiet: 0 }); onCalled?.(open.id); }} disabled={!open.quiet}><CallIcon />I called</Button><Button size="sm" variant="outline" onClick={() => win(open)}><CheckIcon />Won</Button></div>
          </FloatingPanel>
        )}

        <FloatingPanel title="Going cold" note={quiet.length ? `Two weeks without a talk${quiet.length > 7 ? `, ${quiet.length} deals` : ''}` : !deals.length ? 'Nobody to call' : 'Everyone was spoken to'} at="bottom-left" width={272}>
          {quiet.length ? (
            <ul className="-mx-2 max-h-64 overflow-y-auto">
              {quiet.map((d) => <li key={d.id}><button type="button" aria-pressed={d.id === picked} onClick={() => setPicked(d.id)} className="flex w-full items-center gap-2.5 rounded-md px-2 py-2 text-start text-[13px] outline-none hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-secondary"><SnowflakeIcon className="size-3.5 shrink-0 text-warning" /><span className="min-w-0 flex-1 truncate">{d.who}</span><span className="tabular-nums text-muted-foreground">{d.quiet} days</span></button></li>)}
            </ul>
          ) : <p className="text-[13px] text-muted-foreground">{deals.length ? 'Nice. Nothing to rescue today.' : 'Deals show up here after two quiet weeks.'}</p>}
        </FloatingPanel>

        <FloatingPanel at="bottom-right" width="auto" aria-label="Which deals to show" className="@5xl/stage:rounded-2xl" bodyClassName="!p-2">
          <Segmented value={show} onValueChange={setShow} options={[{ value: 'all', label: 'All deals' }, { value: 'soon', label: <><CalendarIcon className="size-3.5" />30 days</> }, { value: 'cold', label: <><SnowflakeIcon className="size-3.5" />Cold</> }]} />
        </FloatingPanel>
      </FloatingStage>
    </>
  );
}

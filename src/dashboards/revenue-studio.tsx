'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { FloatingPanel, FloatingStage } from '@/components/ui/floating-stage';
import { formatCurrency } from '@/components/ui/format';
import { BellRingIcon, CheckIcon, TargetIcon } from '@/components/ui/icons';
import { NumberStepper } from '@/components/ui/number-stepper';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';

/**
 * One step on the way to a sale. `many` and `next` finish the sentence "of every 100 quotes, 33 got a yes"; `next` of the step before the last is 'paid'.
 * `n` came this far. `waiting` is how many still sit here, by the weeks since anyone wrote to them, and `why` the reasons others stopped, in percent. The last step needs only a name and `n`.
 */
export interface Step { name: string; many: string; next: string; n: number; waiting: number[]; why: [string, number][] }
const STEPS: Step[] = [
  { name: 'New leads', many: 'new leads', next: 'a first talk', n: 640, waiting: [14, 13, 9, 6, 5, 3, 2], why: [['Never answered', 58], ['Too small for us', 27], ['Wrong number', 15]] },
  { name: 'First talk', many: 'first talks', next: 'a quote', n: 410, waiting: [11, 12, 8, 4, 3, 2, 1], why: [['No budget this year', 49], ['Only looking', 34], ['We called too late', 17]] },
  { name: 'Quote sent', many: 'quotes', next: 'a yes', n: 190, waiting: [7, 10, 12, 8, 6, 5, 3], why: [['Price too high', 44], ['No answer after a week', 38], ['Bought elsewhere', 18]] },
  { name: 'Said yes', many: 'yeses', next: 'paid', n: 62, waiting: [4, 3, 2, 1, 1, 0, 1], why: [['Loan refused', 52], ['Changed their mind', 31], ['Delivery too slow', 17]] },
  { name: 'Paid', many: '', next: '', n: 48, waiting: [], why: [] },
];
const OLD = 2, DOTS = 14; // weeks after which a deal is old, and the most dots in a pile

/** The whole funnel again if `more` of every 100 at one step went on. Later steps keep their own rate. */
export function whatIf(counts: readonly number[], step: number, more: number) {
  let left = counts[0]!;
  return counts.map((n, i) => { if (i) left *= Math.min(1, n / (counts[i - 1] || 1) + (i - 1 === step ? more / 100 : 0)); return Math.round(left); });
}
/** The step where the same effort brings in the most paid orders. */
export const bestStep = (counts: readonly number[], more: number) => counts.slice(1).map((_, i) => whatIf(counts, i, more).at(-1)!).reduce((best, n, i, all) => (n > all[best]! ? i : best), 0);

const num = (n: number) => n.toLocaleString('en-IN');
const money = (n: number, decimals = 2) => formatCurrency(n, { compact: true, decimals });
const HATCH = 'bg-[repeating-linear-gradient(135deg,currentColor_0_2px,transparent_2px_8px)]';

/** Wants the steps in order, with how many got that far. It works out where most stop and what a change would bring. */
export default function RevenueStudio({ steps = STEPS, deal = 550_000, goal = 30_000_000, period = 'This quarter', onRemind }: {
  steps?: Step[];
  /** What one paid order brings in on average. */
  deal?: number;
  /** What the period should bring in. */
  goal?: number;
  period?: string;
  /** Someone wants to write to everyone who waits too long at a step. */
  onRemind?: (step: string) => void;
}) {
  const last = steps.length - 1;
  const [chosen, setStep] = React.useState(2);
  const [more, setMore] = React.useState(5);
  const [told, setTold] = React.useState<string[]>([]);
  if (last < 1) return <p className="grid min-h-80 place-items-center rounded-2xl border bg-muted p-8 text-sm text-muted-foreground">Add at least two steps to see where people stop.</p>;
  const step = Math.min(chosen, last - 1), at = steps[step]!, counts = steps.map((s) => s.n);
  const next = whatIf(counts, step, more);
  const won = next.at(-1)! * deal, extra = won - counts.at(-1)! * deal;
  const part = goal ? won / goal : 0;
  const stop = 100 - Math.round((counts[step + 1]! / (at.n || 1)) * 100);
  const each = Math.ceil(Math.max(1, ...at.waiting) / DOTS), top = Math.max(1, ...counts);
  // the headline stands above the second step and the money above the third; when those are nearly as tall as the first, the whole drawing moves down
  const low = counts[1]! / top > 0.7 || (counts[2] ?? 0) / top > 0.42;
  const old = at.waiting.slice(OLD).reduce<number>((a, n) => a + n, 0);
  const best = bestStep(counts, more || 5);
  const reminded = told.includes(at.name) || !old;

  const funnel = (
    <div className={cn('flex h-full items-end gap-1.5 px-3 @5xl/stage:absolute @5xl/stage:bottom-28 @5xl/stage:start-7 @5xl/stage:h-auto @5xl/stage:w-[calc(100%-30.5rem)] @5xl/stage:gap-2.5 @5xl/stage:px-0', low ? '@5xl/stage:top-68' : '@5xl/stage:top-7')}>
      {steps.map((s, i) => {
        const n = next[i]!, on = i === step, end = i === last;
        const go = end ? 1 : Math.min(1, next[i + 1]! / (n || 1));
        const Tag = end ? 'div' : 'button';
        return (
          <Tag key={s.name} {...(end ? {} : { type: 'button' as const, 'aria-pressed': on, onClick: () => setStep(i), 'aria-label': `${s.name}, ${num(n)}. ${Math.round(go * 100)} of every 100 go on` })}
            className={cn('group flex h-full min-w-0 flex-1 flex-col justify-end rounded-t-lg text-start outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-muted', on ? 'text-primary' : 'text-foreground')}>
            <span className={cn('font-semibold leading-none tracking-tight tabular-nums', next[0]! < 1000 ? 'text-2xl @5xl/stage:text-5xl' : 'text-sm @5xl/stage:text-3xl')}>{num(n)}</span>
            <span className={cn('mb-2 mt-1.5 min-h-8 text-xs font-medium leading-4 @5xl/stage:min-h-0 @5xl/stage:text-[13px]', !on && 'text-muted-foreground')}>{s.name}</span>
            {/* the hatched part stopped here, the solid part went on */}
            <span className="flex w-full flex-col justify-end overflow-hidden rounded-t-lg transition-[height] duration-(--dur-slow) ease-out" style={{ height: `calc((100% - 5.25rem) * ${n / top})` }}>
              <span className={cn('block flex-1 opacity-45 transition-opacity duration-(--dur-base) group-hover:opacity-70', HATCH)} />
              <span className={cn('flex items-end px-2.5 pb-1.5 text-[13px] font-semibold tabular-nums transition-[height] duration-(--dur-slow) ease-out', on ? 'bg-primary text-primary-foreground' : end ? 'bg-success text-white dark:text-background' : 'bg-foreground text-background')} style={{ height: `${go * 100}%` }}>{!end && `${Math.round(go * 100)}%`}</span>
            </span>
          </Tag>
        );
      })}
    </div>
  );

  return (
    <FloatingStage height={800} sceneClassName="h-[22rem]" className="rounded-2xl border bg-muted" backdrop={funnel}>
      <FloatingPanel bare x={`calc((100% - 33rem) / ${steps.length} + 3.25rem)`} y="1.75rem" width={500} className="-order-2 pt-5 @5xl/stage:pt-0">
        <h1 className="text-balance text-3xl font-semibold tracking-tight">{stop} of every 100 {at.many} never {at.next === 'paid' ? 'get paid' : `get ${at.next}`}</h1>
      </FloatingPanel>
      <FloatingPanel bare x={`calc((100% - 33rem) / ${steps.length} * 2 + 4rem)`} y="9rem" width={400} className="-order-1">
        <p className="text-[13px] text-muted-foreground">{period} {more ? 'could end at' : 'ends at'}</p>
        <p className="mt-1 whitespace-nowrap text-5xl font-semibold tracking-tighter tabular-nums @6xl/stage:text-7xl">{money(won)}</p>
        <p role="status" className="mt-2 text-sm font-medium text-success">{extra ? `${formatCurrency(extra, { compact: true })} more than now` : <span className="font-normal text-muted-foreground">Change a step below to see what it brings</span>}</p>
      </FloatingPanel>

      {/* the green side is the goal itself: it fills up as the quarter does */}
      <FloatingPanel bare x="calc(100% - 17rem)" y="0px" width={272} className="mx-0 h-44 text-success @5xl/stage:h-full" bodyClassName="relative h-full">
        <div className={cn('absolute inset-0 opacity-40', HATCH)} />
        <div className="absolute inset-x-0 bottom-0 bg-success px-6 pt-5 text-white transition-[top] duration-(--dur-slow) ease-out dark:text-background" style={{ top: `${Math.max(0, 1 - part) * 100}%` }}>
          <p className="text-7xl font-semibold leading-none tracking-tighter tabular-nums">{Math.round(part * 100)}%</p>
          <p className="mt-2 text-sm font-medium">of the {money(goal, 0)} goal</p>
        </div>
      </FloatingPanel>

      <FloatingPanel title={at.name} note={`What happens to ${at.many} that stop`} x="calc(100% - 28rem)" y="12.5rem" width={336} className="dark rounded-2xl bg-background [color-scheme:dark]" bodyClassName="pb-5">
        <p className="text-[13px]"><span className="text-3xl font-semibold tabular-nums">{old}</span> wait for {OLD} weeks or more</p>
        <div className="mt-4 flex items-end gap-1.5" role="img" aria-label={`Waiting now, by weeks: ${at.waiting.join(', ')}`}>
          {at.waiting.map((n, w) => (
            <div key={w} className="flex flex-1 flex-col items-center gap-[3px]">
              {Array.from({ length: Math.ceil(n / each) }, (_, k) => <span key={k} className={cn('size-2 rounded-full transition-colors duration-(--dur-base)', w < OLD ? 'bg-foreground/35' : reminded ? 'bg-success' : 'bg-warning')} />)}
              <span className="mt-1 text-[11px] tabular-nums text-muted-foreground">{w && w === at.waiting.length - 1 ? `${w}+` : w}</span>
            </div>
          ))}
        </div>
        <p className="mt-0.5 text-center text-[11px] text-muted-foreground">Weeks since anyone wrote to them{each > 1 && `. A dot is ${each} of them`}</p>
        <ul className="mt-4 grid gap-2 border-t pt-4 text-[13px]">
          {at.why.map(([text, n]) => (
            <li key={text}><p className="flex justify-between gap-3"><span>{text}</span><span className="tabular-nums text-muted-foreground">{n}%</span></p><span aria-hidden className={cn('mt-1 block h-2.5 text-foreground/70 transition-[width] duration-(--dur-medium) ease-out', HATCH)} style={{ width: `${n}%` }} /></li>
          ))}
        </ul>
        <Button className="mt-5 w-full" disabled={reminded} onClick={() => { setTold((t) => [...t, at.name]); onRemind?.(at.name); }}>{!old ? 'Nobody waits that long' : reminded ? <><CheckIcon />Reminders sent to {old}</> : <><BellRingIcon />Send a reminder to {old}</>}</Button>
      </FloatingPanel>

      <FloatingPanel at="bottom" width="auto" aria-label="Try a change" className="@5xl/stage:rounded-2xl" bodyClassName="flex flex-wrap items-center gap-x-3 gap-y-2.5 !p-3 text-sm @5xl/stage:flex-nowrap @5xl/stage:ps-5">
        <span>If</span>
        <NumberStepper label="How many more of every 100" value={more} max={30} onValueChange={setMore} />
        <span className="whitespace-nowrap">more of every 100</span>
        <Select value={String(step)} onValueChange={(v) => setStep(Number(v))}>
          <SelectTrigger aria-label="Step" className="w-36"><SelectValue /></SelectTrigger>
          <SelectContent>{steps.slice(0, -1).map((s, i) => <SelectItem key={s.name} value={String(i)}>{s.many}</SelectItem>)}</SelectContent>
        </Select>
        <span className="whitespace-nowrap">{at.next === 'paid' ? 'got paid' : `got ${at.next}`}</span>
        <Button variant="outline" onClick={() => setStep(best)} disabled={step === best} className="@5xl/stage:ms-2">{step === best ? <><CheckIcon />This step pays most</> : <><TargetIcon />Find the step that pays most</>}</Button>
      </FloatingPanel>
    </FloatingStage>
  );
}

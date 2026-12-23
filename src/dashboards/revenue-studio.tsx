'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { FloatingPanel, FloatingStage } from '@/components/ui/floating-stage';
import { formatCurrency } from '@/components/ui/format';
import { BellRingIcon, CheckIcon, TargetIcon } from '@/components/ui/icons';
import { NumberStepper } from '@/components/ui/number-stepper';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';

// Demo data: swap for your API. `many` and `next` finish the sentence "of every 100 quotes, 33 got a yes".
// `waiting` is how many still sit at this step, by the weeks since anyone touched them.
const STEPS = [
  { name: 'New leads', many: 'new leads', next: 'a first talk', n: 640, waiting: [14, 13, 9, 6, 5, 3, 2], why: [['Never answered', 58], ['Too small for us', 27], ['Wrong number', 15]] },
  { name: 'First talk', many: 'first talks', next: 'a quote', n: 410, waiting: [11, 12, 8, 4, 3, 2, 1], why: [['No budget this year', 49], ['Only looking', 34], ['We called too late', 17]] },
  { name: 'Quote sent', many: 'quotes', next: 'a yes', n: 190, waiting: [7, 10, 12, 8, 6, 5, 3], why: [['Price too high', 44], ['No answer after a week', 38], ['Bought elsewhere', 18]] },
  { name: 'Said yes', many: 'yeses', next: 'paid', n: 62, waiting: [4, 3, 2, 1, 1, 0, 1], why: [['Loan refused', 52], ['Changed their mind', 31], ['Delivery too slow', 17]] },
  { name: 'Paid', many: '', next: '', n: 48, waiting: [], why: [] },
] as const;
const NOW = STEPS.map((s) => s.n);
const DEAL = 550_000, GOAL = 30_000_000, OLD = 2; // average order, the quarter's goal, weeks after which a deal is old

/** The whole funnel again if `more` of every 100 at one step went on. Later steps keep their own rate. */
export function whatIf(counts: readonly number[], step: number, more: number) {
  let left = counts[0]!;
  return counts.map((n, i) => { if (i) left *= Math.min(1, n / counts[i - 1]! + (i - 1 === step ? more / 100 : 0)); return Math.round(left); });
}
/** The step where the same effort brings in the most paid orders. */
export const bestStep = (counts: readonly number[], more: number) => counts.slice(1).map((_, i) => whatIf(counts, i, more).at(-1)!).reduce((best, n, i, all) => (n > all[best]! ? i : best), 0);

const crore = (n: number) => `₹${(n / 10_000_000).toFixed(2)} Cr`;
const HATCH = 'bg-[repeating-linear-gradient(135deg,currentColor_0_2px,transparent_2px_8px)]';

export default function RevenueStudio() {
  const [step, setStep] = React.useState(2);
  const [more, setMore] = React.useState(5);
  const [told, setTold] = React.useState<number[]>([]);
  const at = STEPS[step]!;
  const next = whatIf(NOW, step, more);
  const won = next.at(-1)! * DEAL, extra = won - NOW.at(-1)! * DEAL;
  const part = won / GOAL;
  const stop = 100 - Math.round((NOW[step + 1]! / at.n) * 100);
  const old = at.waiting.slice(OLD).reduce<number>((a, n) => a + n, 0);
  const best = bestStep(NOW, more || 5);
  const reminded = told.includes(step);

  const funnel = (
    <div className="flex h-full items-end gap-1.5 px-3 @5xl/stage:absolute @5xl/stage:bottom-28 @5xl/stage:start-7 @5xl/stage:top-7 @5xl/stage:h-auto @5xl/stage:w-[calc(100%-30.5rem)] @5xl/stage:gap-2.5 @5xl/stage:px-0">
      {STEPS.map((s, i) => {
        const n = next[i]!, on = i === step, last = i === STEPS.length - 1;
        const go = last ? 1 : next[i + 1]! / n;
        const Tag = last ? 'div' : 'button';
        return (
          <Tag key={s.name} {...(last ? {} : { type: 'button' as const, 'aria-pressed': on, onClick: () => setStep(i), 'aria-label': `${s.name}, ${n}. ${Math.round(go * 100)} of every 100 go on` })}
            className={cn('group flex h-full min-w-0 flex-1 flex-col justify-end rounded-t-lg text-start outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-muted', on ? 'text-primary' : 'text-foreground')}>
            <span className="text-2xl font-semibold leading-none tracking-tight tabular-nums @5xl/stage:text-5xl">{n}</span>
            <span className={cn('mb-2 mt-1.5 min-h-8 text-xs font-medium leading-4 @5xl/stage:min-h-0 @5xl/stage:text-[13px]', !on && 'text-muted-foreground')}>{s.name}</span>
            {/* the hatched part stopped here, the solid part went on */}
            <span className="flex w-full flex-col justify-end overflow-hidden rounded-t-lg transition-[height] duration-(--dur-slow) ease-out" style={{ height: `calc((100% - 5.25rem) * ${n / NOW[0]!})` }}>
              <span className={cn('block flex-1 opacity-45 transition-opacity duration-(--dur-base) group-hover:opacity-70', HATCH)} />
              <span className={cn('flex items-end px-2.5 pb-1.5 text-[13px] font-semibold tabular-nums transition-[height] duration-(--dur-slow) ease-out', on ? 'bg-primary text-primary-foreground' : last ? 'bg-success text-white dark:text-background' : 'bg-foreground text-background')} style={{ height: `${go * 100}%` }}>{!last && `${Math.round(go * 100)}%`}</span>
            </span>
          </Tag>
        );
      })}
    </div>
  );

  return (
    <FloatingStage height={800} sceneClassName="h-[22rem]" className="rounded-2xl border bg-muted" backdrop={funnel}>
      <FloatingPanel bare x="calc((100% - 33rem) / 5 + 3.25rem)" y="1.75rem" width={500} className="-order-2 pt-5 @5xl/stage:pt-0">
        <h1 className="text-balance text-3xl font-semibold tracking-tight">{stop} of every 100 {at.many} never {at.next === 'paid' ? 'get paid' : `get ${at.next}`}</h1>
      </FloatingPanel>
      <FloatingPanel bare x="calc((100% - 33rem) / 5 * 2 + 4rem)" y="9rem" width={400} className="-order-1">
        <p className="text-[13px] text-muted-foreground">{more ? 'This quarter could end at' : 'This quarter ends at'}</p>
        <p className="mt-1 whitespace-nowrap text-5xl font-semibold tracking-tighter tabular-nums @6xl/stage:text-7xl">{crore(won)}</p>
        <p role="status" className="mt-2 text-sm font-medium text-success">{extra ? `${formatCurrency(extra, { compact: true })} more than now` : <span className="font-normal text-muted-foreground">Change a step below to see what it brings</span>}</p>
      </FloatingPanel>

      {/* the green side is the goal itself: it fills up as the quarter does */}
      <FloatingPanel bare x="calc(100% - 17rem)" y="0px" width={272} className="mx-0 h-44 text-success @5xl/stage:h-full" bodyClassName="relative h-full">
        <div className={cn('absolute inset-0 opacity-40', HATCH)} />
        <div className="absolute inset-x-0 bottom-0 bg-success px-6 pt-5 text-white transition-[top] duration-(--dur-slow) ease-out dark:text-background" style={{ top: `${Math.max(0, 1 - part) * 100}%` }}>
          <p className="text-7xl font-semibold leading-none tracking-tighter tabular-nums">{Math.round(part * 100)}%</p>
          <p className="mt-2 text-sm font-medium">of the ₹{GOAL / 10_000_000} Cr goal</p>
        </div>
      </FloatingPanel>

      <FloatingPanel title={at.name} note={`What happens to ${at.many} that stop`} x="calc(100% - 28rem)" y="12.5rem" width={336} className="dark rounded-2xl bg-background [color-scheme:dark]" bodyClassName="pb-5">
        <p className="text-[13px]"><span className="text-3xl font-semibold tabular-nums">{old}</span> wait for {OLD} weeks or more</p>
        <div className="mt-4 flex items-end gap-1.5" role="img" aria-label={`Waiting now, by weeks: ${at.waiting.join(', ')}`}>
          {at.waiting.map((n, w) => (
            <div key={w} className="flex flex-1 flex-col items-center gap-[3px]">
              {Array.from({ length: n }, (_, k) => <span key={k} className={cn('size-2 rounded-full transition-colors duration-(--dur-base)', w < OLD ? 'bg-foreground/35' : reminded ? 'bg-success' : 'bg-warning')} />)}
              <span className="mt-1 text-[11px] tabular-nums text-muted-foreground">{w === 6 ? '6+' : w}</span>
            </div>
          ))}
        </div>
        <p className="mt-0.5 text-center text-[11px] text-muted-foreground">Weeks since anyone wrote to them</p>
        <ul className="mt-4 grid gap-2 border-t pt-4 text-[13px]">
          {at.why.map(([text, n]) => (
            <li key={text}><p className="flex justify-between gap-3"><span>{text}</span><span className="tabular-nums text-muted-foreground">{n}%</span></p><span aria-hidden className={cn('mt-1 block h-2.5 text-foreground/70 transition-[width] duration-(--dur-medium) ease-out', HATCH)} style={{ width: `${n}%` }} /></li>
          ))}
        </ul>
        <Button className="mt-5 w-full" disabled={reminded} onClick={() => setTold((t) => [...t, step])}>{reminded ? <><CheckIcon />Reminders sent to {old}</> : <><BellRingIcon />Send a reminder to {old}</>}</Button>
      </FloatingPanel>

      <FloatingPanel at="bottom" width="auto" aria-label="Try a change" className="@5xl/stage:rounded-2xl" bodyClassName="flex flex-wrap items-center gap-x-3 gap-y-2.5 !p-3 text-sm @5xl/stage:flex-nowrap @5xl/stage:ps-5">
        <span>If</span>
        <NumberStepper label="How many more of every 100" value={more} max={30} onValueChange={setMore} />
        <span className="whitespace-nowrap">more of every 100</span>
        <Select value={String(step)} onValueChange={(v) => setStep(Number(v))}>
          <SelectTrigger aria-label="Step" className="w-36"><SelectValue /></SelectTrigger>
          <SelectContent>{STEPS.slice(0, -1).map((s, i) => <SelectItem key={s.name} value={String(i)}>{s.many}</SelectItem>)}</SelectContent>
        </Select>
        <span className="whitespace-nowrap">{at.next === 'paid' ? 'got paid' : `got ${at.next}`}</span>
        <Button variant="outline" onClick={() => setStep(best)} disabled={step === best} className="@5xl/stage:ms-2">{step === best ? <><CheckIcon />This step pays most</> : <><TargetIcon />Find the step that pays most</>}</Button>
      </FloatingPanel>
    </FloatingStage>
  );
}

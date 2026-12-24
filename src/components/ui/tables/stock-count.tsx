'use client';

import * as React from 'react';
import { BarcodeScan } from '@/components/ui/barcode-scan';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/components/ui/format';
import { CheckIcon, ChevronDownIcon } from '@/components/ui/icons';
import { cn } from '@/lib/utils';

/** `system` is how many the books say there are, `cost` what one is worth. */
export interface CountItem { id: string; name: string; code?: string; place?: string; unit?: string; system: number; cost: number }
export interface Counted { count: number; reason?: string }
/** One change to the stock: `by` is what to add, below zero to take away. */
export interface StockChange { id: string; count: number; by: number; value: number; reason: string }

const REASONS = ['Damaged', 'Lost', 'Used but not entered', 'Received but not entered', 'Counted wrong before'];

/** The changes a count leads to, and the first item that is off without a reason. Items nobody counted are left alone. */
export function stockChanges(items: readonly CountItem[], counted: Readonly<Record<string, Counted>>) {
  const off = items.filter((i) => counted[i.id] && counted[i.id]!.count !== i.system);
  const changes = off.map((i): StockChange => { const c = counted[i.id]!, by = c.count - i.system; return { id: i.id, count: c.count, by, value: by * i.cost, reason: c.reason ?? '' }; });
  return { changes, value: changes.reduce((a, c) => a + c.value, 0), done: items.filter((i) => counted[i.id]).length, open: off.find((i) => !counted[i.id]!.reason) };
}

/**
 * Count the shelf against the books. Type a count or scan the items one by one; where they differ it asks for a reason and shows what the difference is worth.
 * `onSave` gets only the items that changed.
 */
export function StockCount({ items, defaultCounted = {}, reasons = REASONS, scan = true, onSave, className }: { items: readonly CountItem[]; /** Counts to go on from, by item id. */ defaultCounted?: Record<string, Counted>; reasons?: readonly string[]; /** Show the scan field. Each scan adds one. */ scan?: boolean; onSave?: (changes: StockChange[]) => void; className?: string }) {
  const [counted, setCounted] = React.useState(defaultCounted);
  const [only, setOnly] = React.useState(false);
  const [tried, setTried] = React.useState(false);
  const { changes, value, done, open } = stockChanges(items, counted);
  const put = (id: string, patch: Partial<Counted>) => setCounted((c) => ({ ...c, [id]: { ...(c[id] ?? { count: 0 }), ...patch } }));
  const clear = (id: string) => setCounted(({ [id]: _, ...rest }) => rest);
  const byCode = (code: string) => items.find((i) => i.code === code || i.id === code);
  const shown = only ? items.filter((i) => changes.some((c) => c.id === i.id)) : items;
  const signed = (n: number) => `${n > 0 ? '+' : n < 0 ? '−' : ''}${Math.abs(n)}`;
  const box = 'h-9 w-full rounded-md border border-input bg-background text-sm outline-none placeholder:text-muted-foreground hover:border-muted-foreground/40 focus:border-ring focus:ring-3 focus:ring-ring/15 aria-invalid:border-destructive';
  const cols = 'grid grid-cols-[minmax(0,1fr)_6rem] items-center gap-x-4 px-4 @3xl/count:grid-cols-[minmax(0,1fr)_5rem_6rem_19rem]';
  return (
    <div className={cn('@container/count w-full text-foreground', className)}>
      <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-3">
        {scan && <BarcodeScan className="max-w-sm" find={(code) => { const i = byCode(code); return i && { name: i.name, more: i.place }; }} onScan={(code) => { const i = byCode(code)!; setCounted((c) => ({ ...c, [i.id]: { ...c[i.id], count: (c[i.id]?.count ?? 0) + 1 } })); }} />}
        <div className="grid w-56 gap-2 pb-2 text-sm">
          <p className="tabular-nums"><b className="font-semibold">{done} of {items.length}</b> counted</p>
          <span aria-hidden className="block h-2 overflow-hidden rounded-full bg-secondary"><span className="block h-full rounded-full bg-primary transition-[width] duration-(--dur-base)" style={{ width: `${(done / Math.max(1, items.length)) * 100}%` }} /></span>
          {changes.length > 0 && <button type="button" aria-pressed={only} onClick={() => setOnly(!only)} className="justify-self-start rounded-md font-medium text-primary outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring">{only ? 'Show all' : changes.length > 1 ? `Only the ${changes.length} that differ` : 'Only the one that differs'}</button>}
        </div>
      </div>

      <div className="mt-2 overflow-hidden rounded-lg border border-input bg-card text-sm" role="group" aria-label="Items to count" onKeyDown={(e) => {
        // Enter goes down the shelf, count to count
        if (e.key !== 'Enter' || !(e.target as HTMLElement).matches('[data-count]')) return;
        e.preventDefault();
        const all = [...e.currentTarget.querySelectorAll<HTMLInputElement>('[data-count]')], next = all[all.indexOf(e.target as HTMLInputElement) + 1];
        next?.focus(); next?.select();
      }}>
        <div aria-hidden className={cn(cols, 'border-b bg-secondary/60 py-2.5 text-xs font-medium text-muted-foreground @max-3xl/count:hidden')}><span>Item</span><span className="text-end">In the books</span><span className="text-end">Counted</span><span>Difference</span></div>
        {shown.map((i) => {
          const c = counted[i.id], by = c ? c.count - i.system : 0;
          return (
            <div key={i.id} className={cn(cols, 'gap-y-2 border-b py-2.5 last:border-b-0', by && 'bg-warning/5')}>
              <div className="min-w-0"><p className="truncate font-medium">{i.name}</p><p className="truncate text-xs text-muted-foreground"><span className="@3xl/count:hidden">{i.system} in the books, </span>{[i.place, i.code ?? i.id].filter(Boolean).join(', ')}</p></div>
              <span className="text-end tabular-nums @max-3xl/count:hidden">{i.system.toLocaleString('en-IN')}{i.unit && <span className="text-xs text-muted-foreground"> {i.unit}</span>}</span>
              <input data-count inputMode="numeric" autoComplete="off" placeholder="Count" aria-label={`${i.name}, counted`} value={c ? c.count : ''} className={cn(box, 'px-2.5 text-end tabular-nums')} onChange={(e) => { const t = e.target.value.replace(/\D/g, ''); if (t) put(i.id, { count: Number(t) }); else clear(i.id); }} />
              <div className={cn('flex min-w-0 items-center gap-3 @max-3xl/count:col-span-2', !by && '@max-3xl/count:hidden')}>
                {by ? <span className={cn('shrink-0 font-medium tabular-nums', by < 0 ? 'text-destructive' : 'text-success')}>{signed(by)} <span className="text-xs font-normal">{by < 0 ? '−' : '+'}{formatCurrency(Math.abs(by * i.cost))}</span></span> : <span className="flex items-center gap-1.5 text-muted-foreground">{c ? <><CheckIcon className="size-4 text-success" />Same as the books</> : 'Not counted yet'}</span>}
                {!!by && <span className="relative min-w-0 flex-1"><select aria-label={`Why ${i.name} differs`} aria-invalid={(tried && !c?.reason) || undefined} value={c?.reason ?? ''} onChange={(e) => put(i.id, { reason: e.target.value })} className={cn(box, 'appearance-none truncate ps-2.5 pe-8')}><option value="" disabled>Choose a reason</option>{reasons.map((r) => <option key={r} className="bg-background">{r}</option>)}</select><ChevronDownIcon className="pointer-events-none absolute end-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" /></span>}
              </div>
            </div>
          );
        })}
        {!shown.length && <p className="px-4 py-8 text-muted-foreground">Nothing to count.</p>}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-end gap-x-6 gap-y-3 text-sm">
        <p role="status" className="me-auto">{tried && open ? <span className="text-destructive">Say why {open.name} differs</span> : changes.length ? <><b className="font-semibold tabular-nums">{value < 0 ? '−' : value > 0 ? '+' : ''}{formatCurrency(Math.abs(value))}</b> <span className="text-muted-foreground">change in stock value</span></> : <span className="text-muted-foreground">{done ? 'Everything you counted matches the books.' : 'Nothing counted yet.'}</span>}</p>
        <Button disabled={!done} onClick={() => { setTried(true); if (!open) onSave?.(changes); }}>Save the count</Button>
      </div>
    </div>
  );
}

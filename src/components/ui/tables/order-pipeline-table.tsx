'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { Avatar, UserInfo } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { AlertCircleIcon, ClockIcon, EditIcon, EyeIcon, TrashIcon } from '@/components/ui/icons';

export interface PipelineOrder {
  id: string;
  /** Order reference, e.g. "#130". */
  ref: string;
  customer: string;
  /** Under the customer name: company, city or the lead it came from. */
  customerNote?: string;
  /** Already formatted, e.g. "₹75,91,000". */
  value: string;
  /** Under the value: items, payment terms. */
  valueNote?: string;
  /** Index into `stages` of the stage the order is in. Past the last index means finished. */
  stage: number;
  /** Days spent in the current stage. 5 or more turns amber, 10 or more red. */
  daysInStage?: number;
  owner: string;
  /** When it is due, as text. */
  due?: string;
  /** Colours `due`. */
  dueTone?: 'ok' | 'soon' | 'late';
}

const dueClass = { ok: 'text-muted-foreground', soon: 'text-warning', late: 'text-destructive' } as const;

/**
 * Orders in a pipeline, one row each. The stage is a segmented bar with the current stage named in a pill,
 * and a stalled order shows how many days it has sat there. Customer, owner and due date carry the context,
 * and the view, edit and delete buttons appear when a row is hovered or focused.
 * `stage` is the index into `stages`; set it past the last stage for a finished order (the whole bar goes green).
 */
export function OrderPipelineTable({ orders, stages, onView, onEdit, onDelete, className }: {
  orders: PipelineOrder[];
  stages: string[];
  onView?: (o: PipelineOrder) => void;
  onEdit?: (o: PipelineOrder) => void;
  onDelete?: (o: PipelineOrder) => void;
  className?: string;
}) {
  const actions = [
    [onView, 'View', EyeIcon, ''], [onEdit, 'Edit', EditIcon, ''], [onDelete, 'Delete', TrashIcon, 'hover:text-destructive'],
  ] as const;
  const hasActions = actions.some(([fn]) => fn);
  return (
    <div className={cn('w-full overflow-x-auto rounded-xl border bg-card', className)}>
      <table className="w-full min-w-[56rem] text-[13px]">
        <thead>
          <tr className="border-b bg-muted/40 text-left text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            <th className="px-4 py-2.5 font-medium">Order</th>
            <th className="px-4 py-2.5 text-right font-medium">Value</th>
            <th className="px-4 py-2.5 font-medium">Stage</th>
            <th className="px-4 py-2.5 font-medium">Owner</th>
            <th className="px-4 py-2.5 font-medium">Due</th>
            {hasActions && <th className="w-28 px-4 py-2.5"><span className="sr-only">Actions</span></th>}
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => {
            const done = o.stage >= stages.length;
            const days = o.daysInStage ?? 0;
            const stalled = !done && days >= 5;
            return (
              <tr key={o.id} className="group border-b last:border-0 transition-colors hover:bg-muted/40 focus-within:bg-muted/40">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <Avatar name={o.customer} size="sm" />
                    <div className="min-w-0">
                      <div className="truncate font-medium">{o.customer}</div>
                      <div className="truncate text-xs text-muted-foreground"><span className="font-mono">{o.ref}</span>{o.customerNote && <> · {o.customerNote}</>}</div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="font-medium tabular-nums">{o.value}</div>
                  {o.valueNote && <div className="whitespace-nowrap text-xs text-muted-foreground">{o.valueNote}</div>}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Badge variant={done ? 'success' : stalled ? (days >= 10 ? 'danger' : 'warning') : 'info'}>{done ? 'Complete' : stages[o.stage]}</Badge>
                    {stalled && <span className="inline-flex items-center gap-1 text-xs text-muted-foreground tabular-nums"><ClockIcon className="size-3" />{days}d here</span>}
                  </div>
                  <div role="img" aria-label={done ? 'All stages complete' : `Stage ${o.stage + 1} of ${stages.length}: ${stages[o.stage]}`} className="mt-2 flex w-44 gap-1">
                    {stages.map((s, i) => (
                      <span key={s} title={s} className={cn('h-1.5 flex-1 rounded-full', done || i < o.stage ? 'bg-success' : i === o.stage ? (stalled ? (days >= 10 ? 'bg-destructive' : 'bg-warning') : 'bg-primary') : 'bg-muted')} />
                    ))}
                  </div>
                </td>
                <td className="px-4 py-3"><UserInfo name={o.owner} size="xs" /></td>
                <td className={cn('px-4 py-3 text-xs tabular-nums', dueClass[o.dueTone ?? 'ok'])}>
                  {o.due ? <span className="inline-flex items-center gap-1">{o.dueTone === 'late' && <AlertCircleIcon className="size-3.5" />}{o.due}</span> : '—'}
                </td>
                {hasActions && (
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-0.5 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100">
                      {actions.map(([fn, label, Icon, extra]) => fn && (
                        <button key={label} type="button" onClick={() => fn(o)} aria-label={`${label} ${o.ref}`} title={label} className={cn('inline-flex size-8 items-center justify-center rounded-md text-muted-foreground outline-none transition-colors hover:bg-secondary hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50', extra)}>
                          <Icon className="size-4" />
                        </button>
                      ))}
                    </div>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { PlusIcon, XIcon } from '@/components/ui/icons';
import { cn } from '@/lib/utils';

/** The look of a field that fills its cell. Put it on your own select or input in a cell. On a narrow screen the field gets a box of its own. */
export const entryCell = 'h-11 w-full min-w-0 bg-transparent px-2.5 text-sm outline-none transition-[box-shadow,background-color] placeholder:text-muted-foreground hover:bg-primary/5 focus:bg-background focus:ring-2 focus:ring-inset focus:ring-ring aria-invalid:bg-destructive/5 aria-invalid:ring-1 aria-invalid:ring-inset aria-invalid:ring-destructive @max-2xl/lines:h-10 @max-2xl/lines:rounded-md @max-2xl/lines:border @max-2xl/lines:border-input @max-2xl/lines:bg-background';

/** A text field for one cell. With `options` the browser suggests from a list. */
export function EntryText({ options, className, ...props }: { options?: readonly string[] } & React.InputHTMLAttributes<HTMLInputElement>) {
  const id = React.useId();
  return <>{options && <datalist id={id}>{options.map((o) => <option key={o} value={o} />)}</datalist>}<input autoComplete="off" list={options && id} className={cn(entryCell, className)} {...props} /></>;
}

/** A number field for one cell. Shows 3,85,000 and takes it back with or without the commas. Empty for 0, with a grey 0 in its place. */
export function EntryNumber({ value, onValueChange, max, locale = 'en-IN', className, ...props }: { value: number; onValueChange: (n: number) => void; max?: number; locale?: string } & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'max'>) {
  const [text, setText] = React.useState<string>();
  return (
    <input
      inputMode="decimal" autoComplete="off" placeholder="0" value={text ?? (value ? value.toLocaleString(locale, { maximumFractionDigits: 6 }) : '')} className={cn(entryCell, 'text-end tabular-nums', className)} {...props}
      onChange={(e) => {
        const el = e.target, digits = (s: string) => s.replace(/[^\d.]/g, ''), t = digits(el.value), n = Number(t);
        if (Number.isNaN(n) || (max !== undefined && n > max)) return;
        if (t !== el.value) { const at = digits(el.value.slice(0, el.selectionStart ?? 0)).length; el.value = t; el.setSelectionRange(at, at); } // the commas go while you type, the cursor stays where it was
        setText(t); onValueChange(n);
      }}
      onBlur={(e) => { setText(undefined); props.onBlur?.(e); }}
    />
  );
}

export interface EntryColumn<T> {
  key: string; label: string;
  /** A CSS grid width, such as '6rem' or 'minmax(10rem, 2fr)'. */
  width?: string;
  end?: boolean;
  /** Takes the whole width of the small form on a phone. The first column always does. */
  wide?: boolean;
  /** Worked out, not typed: the cell gets a quiet background. */
  fixed?: boolean;
  /** Stands under the column in a last row, such as a total. */
  foot?: React.ReactNode;
  /** Draw the field. Spread `field` on it, so it has a name for screen readers. */
  cell: (line: T, set: (patch: Partial<T>) => void, field: { 'aria-label': string }) => React.ReactNode;
}

/**
 * Lines you type fast, for a bill, a purchase order or a journal: Enter goes to the next field, and after the last one it adds a line.
 * On a narrow screen each line becomes a small form. You keep the lines; each needs an `id`.
 */
export function EntryLines<T extends { id: string }>({ lines, onLinesChange, columns, blank, label, addLabel = 'Add a line', least = 1, className }: {
  lines: T[]; onLinesChange: (lines: T[]) => void; columns: EntryColumn<T>[];
  /** Makes a new, empty line. */
  blank: () => T;
  /** What the lines are, for screen readers. */
  label: string;
  addLabel?: string;
  /** Lines that always stay. */
  least?: number;
  className?: string;
}) {
  const root = React.useRef<HTMLDivElement>(null), goTo = React.useRef<number>(undefined);
  const fields = (row?: number) => [...(root.current?.querySelectorAll<HTMLInputElement>(`${row === undefined ? '' : `[data-line="${row}"] `}:is(input, select):not([disabled]):not([readonly])`) ?? [])];
  const focus = (el?: HTMLInputElement) => { el?.focus(); el?.select?.(); };
  React.useEffect(() => { if (goTo.current !== undefined) { focus(fields(goTo.current)[0]); goTo.current = undefined; } }, [lines.length]);

  const add = () => { goTo.current = lines.length; onLinesChange([...lines, blank()]); };
  const remove = (i: number) => { goTo.current = Math.max(0, i - 1); onLinesChange(lines.filter((_, n) => n !== i)); };
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== 'Enter' || e.nativeEvent.isComposing || (e.target as HTMLElement).tagName === 'BUTTON') return;
    e.preventDefault(); // or it would send the form around it
    const all = fields(), at = all.indexOf(e.target as HTMLInputElement), next = all[at + (e.shiftKey ? -1 : 1)];
    if (next) focus(next); else if (!e.shiftKey) add();
  };
  const grid = { '--lines': `2rem ${columns.map((c) => c.width ?? 'minmax(0, 1fr)').join(' ')} 2.5rem` } as React.CSSProperties;
  const across = '@2xl/lines:grid @2xl/lines:grid-cols-(--lines)', muted = 'bg-secondary/60 text-xs text-muted-foreground';
  return (
    <div className={cn('@container/lines w-full', className)} style={grid}>
      <div className="overflow-hidden rounded-lg border border-input bg-card text-card-foreground">
        <div ref={root} role="group" aria-label={label} onKeyDown={onKeyDown}>
          <div aria-hidden className={cn('hidden border-b font-medium @2xl/lines:divide-x', muted, across)}>
            <span />{columns.map((c) => <span key={c.key} className={cn('truncate px-2.5 py-2.5', c.end && 'text-end')}>{c.label}</span>)}<span />
          </div>
          {lines.map((line, i) => (
            <div key={line.id} data-line={i} className={cn('relative grid grid-cols-2 gap-2.5 border-b p-4 pe-14 @2xl/lines:gap-0 @2xl/lines:divide-x @2xl/lines:p-0', across)}>
              <span className={cn('hidden place-items-center tabular-nums @2xl/lines:grid', muted)}>{i + 1}</span>
              {columns.map((c, n) => (
                <div key={c.key} className={cn('min-w-0 @2xl/lines:grid @2xl/lines:items-center', c.end && '@2xl/lines:text-end', c.fixed && '@2xl/lines:bg-secondary/60', (!n || c.wide) && '@max-2xl/lines:col-span-2')}>
                  <span aria-hidden className="mb-1 block text-xs font-medium @2xl/lines:hidden">{c.label}</span>
                  {c.cell(line, (patch) => onLinesChange(lines.map((l) => (l.id === line.id ? { ...l, ...patch } : l))), { 'aria-label': `${c.label}, line ${i + 1}` })}
                </div>
              ))}
              <span className="grid place-items-center @max-2xl/lines:absolute @max-2xl/lines:end-3 @max-2xl/lines:top-9"><Button variant="ghost" size="icon-sm" disabled={lines.length <= least} aria-label={`Remove line ${i + 1}`} onClick={() => remove(i)} className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"><XIcon /></Button></span>
            </div>
          ))}
        </div>
        <button type="button" onClick={add} className="flex h-11 w-full items-center gap-2 px-2.5 text-sm font-medium text-primary outline-none transition-colors hover:bg-primary/5 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring [&_svg]:size-4"><PlusIcon />{addLabel}</button>
        {columns.some((c) => c.foot !== undefined) && (
          <div className={cn('grid grid-cols-2 gap-x-2.5 gap-y-1 border-t bg-secondary/60 p-4 text-sm font-semibold tabular-nums @2xl/lines:gap-0 @2xl/lines:p-0', across)}>
            <span className="@max-2xl/lines:hidden" />
            {columns.map((c, n) => <div key={c.key} className={cn('min-w-0 @2xl/lines:px-2.5 @2xl/lines:py-3', c.end && '@2xl/lines:text-end', !n && '@max-2xl/lines:col-span-2', c.foot === undefined && '@max-2xl/lines:hidden')}>{c.foot !== undefined && <>{n > 0 && <span className="block text-xs font-medium text-muted-foreground @2xl/lines:sr-only">{c.label} </span>}{c.foot}</>}</div>)}
            <span className="@max-2xl/lines:hidden" />
          </div>
        )}
      </div>
    </div>
  );
}

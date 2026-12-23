'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { PlusIcon, XIcon } from '@/components/ui/icons';
import { cn } from '@/lib/utils';

const cell = 'h-9 w-full min-w-0 rounded-md border border-transparent bg-transparent px-2 text-sm outline-none transition-[border,box-shadow,background-color] placeholder:text-muted-foreground/70 hover:border-input focus:border-ring focus:bg-background focus:ring-3 focus:ring-ring/15 aria-invalid:border-destructive @max-2xl/lines:border-input';

/** A text field for one cell. With `options` the browser suggests from a list. */
export function EntryText({ options, className, ...props }: { options?: readonly string[] } & React.InputHTMLAttributes<HTMLInputElement>) {
  const id = React.useId();
  return <>{options && <datalist id={id}>{options.map((o) => <option key={o} value={o} />)}</datalist>}<input autoComplete="off" list={options && id} className={cn(cell, className)} {...props} /></>;
}

/** A number field for one cell: empty for 0, keeps what you type until you leave it, takes 1,250.50 with the commas. */
export function EntryNumber({ value, onValueChange, max, className, ...props }: { value: number; onValueChange: (n: number) => void; max?: number } & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'max'>) {
  const [text, setText] = React.useState<string>();
  return (
    <input
      inputMode="decimal" autoComplete="off" value={text ?? (value || '')} className={cn(cell, 'text-end tabular-nums', className)} {...props}
      onChange={(e) => {
        const t = e.target.value.replace(/[^\d.]/g, ''), n = Number(t);
        if (Number.isNaN(n) || (max !== undefined && n > max)) return;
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
  const grid = { '--lines': `1.75rem ${columns.map((c) => c.width ?? 'minmax(0, 1fr)').join(' ')} 2.25rem` } as React.CSSProperties;
  return (
    <div className={cn('@container/lines', className)} style={grid}>
      <div ref={root} role="group" aria-label={label} onKeyDown={onKeyDown}>
        <div aria-hidden className="grid grid-cols-(--lines) gap-x-1 border-b pb-2 text-xs text-muted-foreground @max-2xl/lines:hidden">
          <span />{columns.map((c) => <span key={c.key} className={cn('px-2', c.end && 'text-end')}>{c.label}</span>)}
        </div>
        {lines.map((line, i) => (
          <div key={line.id} data-line={i} className="group grid items-center gap-x-1 border-b py-1 @2xl/lines:grid-cols-(--lines) @max-2xl/lines:relative @max-2xl/lines:grid-cols-2 @max-2xl/lines:gap-2 @max-2xl/lines:py-4 @max-2xl/lines:pe-10">
            <span className="text-xs text-muted-foreground tabular-nums @max-2xl/lines:hidden">{i + 1}</span>
            {columns.map((c, n) => (
              <div key={c.key} className={cn('min-w-0', c.end && '@2xl/lines:text-end', (!n || c.wide) && '@max-2xl/lines:col-span-2')}>
                <span aria-hidden className="mb-1 block text-xs text-muted-foreground @2xl/lines:hidden">{c.label}</span>
                {c.cell(line, (patch) => onLinesChange(lines.map((l) => (l.id === line.id ? { ...l, ...patch } : l))), { 'aria-label': `${c.label}, line ${i + 1}` })}
              </div>
            ))}
            <Button variant="ghost" size="icon-sm" disabled={lines.length <= least} aria-label={`Remove line ${i + 1}`} onClick={() => remove(i)} className="text-muted-foreground @max-2xl/lines:absolute @max-2xl/lines:end-0 @max-2xl/lines:top-9"><XIcon /></Button>
          </div>
        ))}
      </div>
      <Button variant="ghost" size="sm" className="mt-2" onClick={add}><PlusIcon />{addLabel}</Button>
    </div>
  );
}

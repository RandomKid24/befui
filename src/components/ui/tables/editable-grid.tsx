'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { AlertCircleIcon } from '@/components/ui/icons';

export type GridValue = string | number;
export type GridRow = { id: string } & Record<string, GridValue>;
export interface GridColumn {
  key: string;
  label: string;
  /** `number` aligns to the end, accepts "1,200" and refuses text. `options` turns the cell into a list. */
  type?: 'text' | 'number';
  options?: string[];
  width?: number;
  readOnly?: boolean;
  format?: (v: GridValue) => string;
  /** Return a message when the value is not allowed. The value is kept and marked, so nothing typed is lost. */
  validate?: (v: GridValue, row: GridRow) => string | undefined;
}

type At = { r: number; c: number };
const clamp = (n: number, max: number) => Math.max(0, Math.min(max, n));

/** Copied spreadsheet cells to rows of text. Quoted cells may hold tabs, line breaks and doubled quotes. */
export function parseTsv(text: string): string[][] {
  const rows: string[][] = [[]];
  let cell = '', quoted = false;
  const end = () => { rows[rows.length - 1]!.push(cell); cell = ''; };
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]!;
    if (quoted) { if (ch !== '"') cell += ch; else if (text[i + 1] === '"') { cell += '"'; i++; } else quoted = false; }
    else if (ch === '"' && cell === '') quoted = true;
    else if (ch === '\t') end();
    else if (ch === '\n') { end(); rows.push([]); }
    else if (ch !== '\r') cell += ch;
  }
  if (cell !== '' || rows[rows.length - 1]!.length) end(); else rows.pop();
  return rows;
}

/**
 * A table you type into like a spreadsheet: arrows move, typing or Enter edits, Shift extends the selection, and copy, paste and undo work with Excel and Google Sheets.
 * Bad values stay in place with a message, so a paste never silently drops data. The strip below sums what is selected.
 */
export function EditableGrid({ columns, rows, onRowsChange, newRow, label, height, className }: {
  columns: GridColumn[];
  rows: GridRow[];
  onRowsChange: (rows: GridRow[]) => void;
  /** Makes a blank row. With it, "Add row" appears and a paste may run past the last row. */
  newRow?: () => GridRow;
  /** What the table holds, for screen readers. */
  label: string;
  /** Scrolls inside this height, with the header pinned. */
  height?: number;
  className?: string;
}) {
  const root = React.useRef<HTMLTableElement>(null);
  const [at, setAt] = React.useState<At>({ r: 0, c: 0 });
  const [to, setTo] = React.useState<At>({ r: 0, c: 0 });
  const [draft, setDraft] = React.useState<string>(); // text being typed; undefined while not editing
  const [said, setSaid] = React.useState('');
  const past = React.useRef<GridRow[][]>([]);
  const future = React.useRef<GridRow[][]>([]);
  const wantFocus = React.useRef(false);
  const last = { r: rows.length - 1, c: columns.length - 1 };

  const box = { r0: Math.min(at.r, to.r), r1: Math.min(Math.max(at.r, to.r), last.r), c0: Math.min(at.c, to.c), c1: Math.max(at.c, to.c) };
  const inBox = (r: number, c: number) => r >= box.r0 && r <= box.r1 && c >= box.c0 && c <= box.c1;

  React.useEffect(() => {
    if (!wantFocus.current || draft !== undefined) return;
    wantFocus.current = false;
    root.current?.querySelector<HTMLElement>(`[data-cell="${at.r}:${at.c}"]`)?.focus();
  });

  const commit = (next: GridRow[]) => { past.current = [...past.current.slice(-99), rows]; future.current = []; onRowsChange(next); };
  const step = (from: React.RefObject<GridRow[][]>, into: React.RefObject<GridRow[][]>, word: string) => {
    const prev = from.current.pop();
    if (!prev) return setSaid(`Nothing to ${word}`);
    into.current.push(rows);
    onRowsChange(prev);
    setSaid(word === 'undo' ? 'Undone' : 'Redone');
  };
  /** Text to a value of the column. Text in a number column stays text, and `error` below marks it. */
  const read = (col: GridColumn, text: string): GridValue => {
    const t = text.trim();
    if (col.type !== 'number' || t === '') return t;
    const n = Number(t.replace(/[,\s₹$€£%]/g, ''));
    return Number.isFinite(n) ? n : t;
  };
  const error = (col: GridColumn, row: GridRow) => {
    const v = row[col.key] ?? '';
    if (col.type === 'number' && typeof v === 'string' && v !== '') return `"${v}" is not a number`;
    if (col.options && v !== '' && !col.options.includes(String(v))) return `"${v}" is not one of ${col.options.join(', ')}`;
    return col.validate?.(v, row);
  };
  const show = (col: GridColumn, row: GridRow) => {
    const v = row[col.key] ?? '';
    return v === '' ? '' : col.format && !(col.type === 'number' && typeof v === 'string') ? col.format(v) : col.type === 'number' && typeof v === 'number' ? v.toLocaleString() : String(v);
  };

  const move = (r: number, c: number, extend = false) => {
    const next = { r: clamp(r, last.r), c: clamp(c, last.c) };
    if (extend) { setTo(next); return; }
    wantFocus.current = true;
    setAt(next); setTo(next); setSaid('');
  };
  const edit = (start?: string) => { const col = columns[at.c]!; if (!rows[at.r] || col.readOnly) return; setTo(at); setDraft(start ?? String(rows[at.r]![col.key] ?? '')); };
  const save = (dr: number, dc: number, text = draft) => {
    const col = columns[at.c]!, row = rows[at.r]!;
    const v = read(col, text ?? '');
    if (v !== (row[col.key] ?? '')) commit(rows.map((x, i) => (i === at.r ? { ...x, [col.key]: v } : x)));
    setDraft(undefined);
    move(at.r + dr, at.c + dc);
  };
  const clear = () => {
    const next = rows.map((row, r) => (r < box.r0 || r > box.r1 ? row : { ...row, ...Object.fromEntries(columns.filter((col, c) => c >= box.c0 && c <= box.c1 && !col.readOnly).map((col) => [col.key, ''])) }));
    commit(next as GridRow[]);
  };
  const copy = (e: React.ClipboardEvent) => {
    if (draft !== undefined) return;
    e.preventDefault();
    const q = (s: string) => (/["\t\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);
    e.clipboardData.setData('text/plain', rows.slice(box.r0, box.r1 + 1).map((row) => columns.slice(box.c0, box.c1 + 1).map((col) => q(String(row[col.key] ?? ''))).join('\t')).join('\n'));
    setSaid(`Copied ${(box.r1 - box.r0 + 1) * (box.c1 - box.c0 + 1)} cells`);
  };
  const paste = (e: React.ClipboardEvent) => {
    if (draft !== undefined) return;
    e.preventDefault();
    let block = parseTsv(e.clipboardData.getData('text/plain'));
    if (!block.length) return;
    // one copied cell fills the whole selection, like a spreadsheet does
    if (block.length === 1 && block[0]!.length === 1) block = Array.from({ length: box.r1 - box.r0 + 1 }, () => Array<string>(box.c1 - box.c0 + 1).fill(block[0]![0]!));
    const next = [...rows];
    while (newRow && next.length < box.r0 + block.length) next.push(newRow());
    let cells = 0, lost = 0;
    block.forEach((line, i) => line.forEach((text, j) => {
      const r = box.r0 + i, col = columns[box.c0 + j];
      if (!next[r] || !col || col.readOnly) { lost++; return; }
      next[r] = { ...next[r]!, [col.key]: read(col, text) };
      cells++;
    }));
    commit(next);
    setAt({ r: box.r0, c: box.c0 });
    setTo({ r: clamp(box.r0 + block.length - 1, next.length - 1), c: clamp(box.c0 + block[0]!.length - 1, last.c) });
    setSaid(`Pasted ${cells} cells${lost ? `. ${lost} did not fit or are read-only` : ''}`);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (draft !== undefined) return;
    const from = e.shiftKey ? to : at;
    const mod = e.metaKey || e.ctrlKey;
    if (mod && e.key.toLowerCase() === 'z') { e.preventDefault(); return e.shiftKey ? step(future, past, 'redo') : step(past, future, 'undo'); }
    if (mod && e.key.toLowerCase() === 'y') { e.preventDefault(); return step(future, past, 'redo'); }
    if (mod && e.key.toLowerCase() === 'a') { e.preventDefault(); setAt({ r: 0, c: 0 }); setTo(last); return; }
    const arrow = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
    if (arrow) { e.preventDefault(); return move(mod ? (arrow[0] ? (arrow[0] < 0 ? 0 : last.r) : from.r) : from.r + arrow[0]!, mod ? (arrow[1] ? (arrow[1] < 0 ? 0 : last.c) : from.c) : from.c + arrow[1]!, e.shiftKey); }
    if (mod || e.altKey) return;
    if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); return move(from.r, e.key === 'Home' ? 0 : last.c, e.shiftKey); }
    if (e.key === 'Enter' || e.key === 'F2') { e.preventDefault(); return edit(); }
    if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); return clear(); }
    if (e.key.length === 1 && !columns[at.c]!.options) { e.preventDefault(); return edit(e.key); } // typing replaces what is there
  };

  const numbers: number[] = [];
  let bad = 0;
  rows.forEach((row, r) => columns.forEach((col, c) => { if (inBox(r, c) && typeof row[col.key] === 'number') numbers.push(row[col.key] as number); if (error(col, row)) bad++; }));
  const many = box.r0 !== box.r1 || box.c0 !== box.c1;
  const here = rows[at.r] && error(columns[at.c]!, rows[at.r]!);
  const n = (v: number) => v.toLocaleString(undefined, { maximumFractionDigits: 2 });

  return (
    <div className={cn('min-w-0 overflow-hidden rounded-lg border bg-card text-sm', className)}>
      <div className="overflow-auto" style={{ maxHeight: height }}>
        <table ref={root} role="grid" aria-label={label} aria-multiselectable onKeyDown={onKey} onCopy={copy} onPaste={paste} className="w-full border-separate border-spacing-0 select-none">
          <thead>
            <tr>
              <th aria-hidden className="sticky top-0 z-10 w-10 border-b border-e bg-muted" />
              {columns.map((col) => <th key={col.key} scope="col" style={{ minWidth: col.width ?? 120 }} className={cn('sticky top-0 z-10 whitespace-nowrap border-b border-e bg-muted px-2.5 py-2 text-xs font-medium text-muted-foreground last:border-e-0', col.type === 'number' ? 'text-end' : 'text-start')}>{col.label}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={row.id}>
                <th scope="row" className="border-b border-e bg-muted px-2 text-center text-[11px] font-normal tabular-nums text-muted-foreground">{r + 1}</th>
                {columns.map((col, c) => {
                  const on = at.r === r && at.c === c;
                  const problem = error(col, row);
                  const typing = on && draft !== undefined;
                  const field = 'absolute inset-0 z-10 size-full bg-background px-2.5 text-foreground outline-2 -outline-offset-2 outline-primary';
                  return (
                    <td
                      key={col.key} role="gridcell" data-cell={`${r}:${c}`} tabIndex={on ? 0 : -1} aria-selected={inBox(r, c)} aria-readonly={col.readOnly || undefined} aria-invalid={problem ? true : undefined} title={problem}
                      onPointerDown={(e) => { if (typing) return; if (e.shiftKey) { e.preventDefault(); setTo({ r, c }); } else { setAt({ r, c }); setTo({ r, c }); setSaid(''); } }}
                      onPointerEnter={(e) => { if (e.buttons === 1 && e.pointerType === 'mouse' && draft === undefined) setTo({ r, c }); }}
                      onDoubleClick={() => edit()}
                      className={cn('relative h-9 border-b border-e px-2.5 outline-none last:border-e-0 focus:outline-2 focus:-outline-offset-2 focus:outline-primary', col.type === 'number' && 'text-end tabular-nums', col.readOnly && 'text-muted-foreground', inBox(r, c) && many && 'bg-primary-soft', problem && 'bg-destructive/10')}
                    >
                      <span className="flex items-center gap-1.5">{problem && <AlertCircleIcon className="size-3.5 shrink-0 text-destructive" />}<span className="min-w-0 flex-1 truncate">{show(col, row)}</span></span>
                      {typing && (col.options ? (
                        <select autoFocus aria-label={`${col.label}, row ${r + 1}`} value={draft} onChange={(e) => save(0, 0, e.target.value)} onBlur={() => setDraft(undefined)} onKeyDown={(e) => { e.stopPropagation(); if (e.key === 'Escape') { wantFocus.current = true; setDraft(undefined); } }} className={field}>
                          {!col.options.includes(draft) && <option value={draft}>{draft || 'Choose'}</option>}
                          {col.options.map((o) => <option key={o}>{o}</option>)}
                        </select>
                      ) : (
                        <input
                          autoFocus aria-label={`${col.label}, row ${r + 1}`} value={draft} inputMode={col.type === 'number' ? 'decimal' : undefined} onChange={(e) => setDraft(e.target.value)} onBlur={() => save(0, 0)}
                          onKeyDown={(e) => {
                            e.stopPropagation();
                            if (e.key === 'Enter') { e.preventDefault(); save(e.shiftKey ? -1 : 1, 0); }
                            else if (e.key === 'Tab') { e.preventDefault(); save(0, e.shiftKey ? -1 : 1); }
                            else if (e.key === 'Escape') { wantFocus.current = true; setDraft(undefined); }
                          }}
                          className={cn(field, col.type === 'number' && 'text-end tabular-nums')}
                        />
                      ))}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex min-h-9 flex-wrap items-center gap-x-5 gap-y-1 bg-muted px-2.5 py-1.5 text-xs text-muted-foreground">
        {newRow && <button type="button" onClick={() => { commit([...rows, newRow()]); wantFocus.current = true; setAt({ r: rows.length, c: 0 }); setTo({ r: rows.length, c: 0 }); }} className="rounded font-medium text-primary outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring">Add row</button>}
        <span role="status" className="min-w-0 flex-1">{here ? <span className="text-destructive">{here}</span> : said || (bad ? `${bad} ${bad === 1 ? 'cell needs' : 'cells need'} a look` : `${rows.length} rows`)}</span>
        {many && numbers.length > 1 && <span className="tabular-nums">Sum <b className="font-medium text-foreground">{n(numbers.reduce((a, b) => a + b, 0))}</b><span className="ms-4">Average <b className="font-medium text-foreground">{n(numbers.reduce((a, b) => a + b, 0) / numbers.length)}</b></span></span>}
      </div>
    </div>
  );
}

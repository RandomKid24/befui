'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { CheckIcon, FileSpreadsheetIcon, UploadIcon } from '@/components/ui/icons';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export interface ImportField {
  key: string;
  label: string;
  required?: boolean;
  /** Other headings that mean the same, such as "e-mail" or "mail id". */
  aliases?: string[];
  type?: 'text' | 'number' | 'email' | 'date';
  /** A further rule. Return a message when the value is not allowed. */
  validate?: (value: string) => string | undefined;
}
export type ImportRow = Record<string, string>;

/** CSV text to rows. Finds the separator itself (comma, semicolon or tab) and understands quotes, quoted line breaks and a leading byte-order mark. */
export function parseCsv(text: string): string[][] {
  const src = text.replace(/^\uFEFF/, '');
  const head = src.slice(0, src.search(/\r?\n|$/)).replace(/"[^"]*"/g, '');
  const sep = [',', ';', '\t'].map((s) => [s, head.split(s).length] as const).sort((a, b) => b[1] - a[1])[0]![0];
  const rows: string[][] = [];
  let row: string[] = [], cell = '', quoted = false;
  const endRow = () => { row.push(cell); cell = ''; if (row.some((c) => c.trim())) rows.push(row); row = []; };
  for (let i = 0; i < src.length; i++) {
    const ch = src[i]!;
    if (quoted) { if (ch !== '"') cell += ch; else if (src[i + 1] === '"') { cell += '"'; i++; } else quoted = false; }
    else if (ch === '"' && !cell.trim()) { quoted = true; cell = ''; }
    else if (ch === sep) { row.push(cell); cell = ''; }
    else if (ch === '\n') endRow();
    else if (ch !== '\r') cell += ch;
  }
  endRow();
  return rows;
}

const plain = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const NONE = '-';

/** Matches each field to a column by its name or an alias, exact first, then one inside the other. A column is used once. */
export function matchColumns(fields: ImportField[], header: string[]): Record<string, number> {
  const used = new Set<number>();
  const out: Record<string, number> = {};
  for (const exact of [true, false]) for (const f of fields) {
    if (f.key in out) continue;
    const names = [f.label, f.key, ...(f.aliases ?? [])].map(plain);
    const at = header.findIndex((h, i) => !used.has(i) && plain(h) !== '' && names.some((n) => (exact ? n === plain(h) : n.length > 3 && plain(h).length > 3 && (plain(h).includes(n) || n.includes(plain(h))))));
    if (at >= 0) { out[f.key] = at; used.add(at); }
  }
  return out;
}

function problem(f: ImportField, value: string): string | undefined {
  const v = value.trim();
  if (!v) return f.required ? `${f.label} is missing` : undefined;
  if (f.type === 'number' && !Number.isFinite(Number(v.replace(/[,\s]/g, '')))) return `"${v}" is not a number`;
  if (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(v)) return `"${v}" is not an email address`;
  if (f.type === 'date' && Number.isNaN(Date.parse(v))) return `"${v}" is not a date, use 2026-12-31`;
  return f.validate?.(v);
}

/**
 * Brings a spreadsheet in, in three steps on one card: choose or paste a file, match its columns to your fields, then fix the rows that are wrong without leaving the page.
 * The file is read in the browser. `onImport` gets clean rows only.
 */
export function CsvImport({ fields, onImport, noun = 'rows', maxRows = 5000, sample, className }: {
  fields: ImportField[];
  onImport: (rows: ImportRow[]) => void;
  /** What a row is, such as "people". */
  noun?: string;
  maxRows?: number;
  /** Text of a sample file. Adds a "Try a sample" button. */
  sample?: string;
  className?: string;
}) {
  const [file, setFile] = React.useState<{ name: string; header: string[]; body: string[][] }>();
  const [map, setMap] = React.useState<Record<string, number>>({});
  const [step, setStep] = React.useState<0 | 1 | 2 | 3>(0);
  const [failed, setFailed] = React.useState('');
  const [over, setOver] = React.useState(false);
  const [done, setDone] = React.useState(0);
  const input = React.useRef<HTMLInputElement>(null);
  const title = React.useRef<HTMLHeadingElement>(null);
  const moved = React.useRef(false);
  // each step takes the focus to its heading, so a keyboard or screen reader starts from the top of it
  React.useEffect(() => { if (moved.current) title.current?.focus(); }, [step]);
  const to = (s: 0 | 1 | 2 | 3) => { moved.current = true; setStep(s); };

  const load = (name: string, text: string) => {
    const [header, ...body] = parseCsv(text);
    if (!header || !body.length) return setFailed('This file has no rows under its headings.');
    if (body.length > maxRows) return setFailed(`This file has ${body.length.toLocaleString()} rows. The limit is ${maxRows.toLocaleString()}, so split it first.`);
    setFailed('');
    setFile({ name, header, body });
    setMap(matchColumns(fields, header));
    to(1);
  };
  const read = async (f?: File) => {
    if (!f) return;
    if (!/\.(csv|tsv|txt)$/i.test(f.name)) return setFailed(`${f.name} is not a CSV file. In Excel, use Save as and choose CSV.`);
    try { load(f.name, await f.text()); } catch { setFailed(`${f.name} could not be read. Try choosing it again.`); }
  };

  const cell = (row: string[], key: string) => (map[key] === undefined ? '' : (row[map[key]!] ?? ''));
  const unmatched = fields.filter((f) => f.required && map[f.key] === undefined);
  const bad = React.useMemo(() => {
    if (step !== 2 || !file) return [];
    return file.body.flatMap((row, r) => fields.map((f) => ({ r, f, text: problem(f, cell(row, f.key)) })).filter((x) => x.text));
  }, [step, file, map, fields]);
  // rows stay on the list while you correct them, so a fixed row does not vanish under the cursor
  const [listed, setListed] = React.useState<{ r: number; key: string }[]>([]);
  const check = () => {
    setListed(file!.body.flatMap((row, r) => fields.filter((f) => problem(f, cell(row, f.key))).map((f) => ({ r, key: f.key }))));
    to(2);
  };
  const badRows = new Set(bad.map((b) => b.r));
  const good = file ? file.body.length - badRows.size : 0;
  const change = (r: number, key: string, v: string) => setFile((f) => f && { ...f, body: f.body.map((row, i) => { if (i !== r) return row; const next = [...row]; next[map[key]!] = v; return next; }) });
  const finish = () => {
    const rows = file!.body.filter((_, i) => !badRows.has(i)).map((row) => Object.fromEntries(fields.map((f) => [f.key, cell(row, f.key).trim()])));
    onImport(rows);
    setDone(rows.length);
    to(3);
  };
  const left = file ? file.body.length - done : 0;
  const h = (text: string, sub?: React.ReactNode) => (
    <div>
      <h3 ref={title} tabIndex={-1} className="text-base font-semibold outline-none">{text}</h3>
      {sub && <p className="mt-0.5 text-[13px] text-muted-foreground">{sub}</p>}
    </div>
  );

  return (
    <section aria-label={`Import ${noun}`} className={cn('w-full overflow-hidden rounded-lg border bg-card', className)}>
      <ol className="flex gap-5 border-b px-5 text-[13px]">
        {['Choose', 'Match', 'Check'].map((s, i) => (
          <li key={s} aria-current={step === i ? 'step' : undefined} className={cn('-mb-px flex items-center gap-1.5 border-b-2 border-transparent py-3', step === i ? 'border-primary font-medium text-foreground' : 'text-muted-foreground')}>
            {step > i ? <CheckIcon className="size-3.5 text-success" aria-label="Done" /> : null}{s}
          </li>
        ))}
      </ol>
      <div className="grid gap-5 p-5">
        {step === 0 && (
          <>
            <div
              onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
              onDrop={(e) => { e.preventDefault(); setOver(false); void read(e.dataTransfer.files[0]); }}
              onPaste={(e) => { const t = e.clipboardData.getData('text/plain'); if (t.includes('\n')) { e.preventDefault(); load('Pasted cells', t); } }}
              className={cn('grid justify-items-center gap-3 rounded-lg border border-dashed border-input px-4 py-9 text-center transition-colors duration-(--dur-fast)', over && 'border-primary bg-accent')}
            >
              <FileSpreadsheetIcon className="size-6 text-muted-foreground" />
              {h(`Drop a CSV file of ${noun}`, 'Or click here and paste cells copied from a spreadsheet. The first row must hold the headings.')}
              <div className="flex flex-wrap justify-center gap-2">
                <Button type="button" onClick={() => input.current?.click()}><UploadIcon /> Choose a file</Button>
                {sample && <Button type="button" variant="outline" onClick={() => load('sample.csv', sample)}>Try a sample</Button>}
              </div>
              <input ref={input} type="file" accept=".csv,.tsv,.txt,text/csv" aria-label={`CSV file of ${noun}`} className="sr-only" tabIndex={-1} onChange={(e) => { void read(e.target.files?.[0]); e.target.value = ''; }} />
            </div>
            {failed && <p role="alert" className="text-sm text-destructive">{failed}</p>}
          </>
        )}
        {step === 1 && file && (
          <>
            {h('Match the columns', <>{file.name}, {file.body.length.toLocaleString()} {noun}. Check that each field takes the right column.</>)}
            <ul className="divide-y border-y">
              {fields.map((f) => {
                const col = map[f.key];
                const eg = col === undefined ? undefined : file.body.find((r) => r[col]?.trim())?.[col];
                return (
                  <li key={f.key} className="grid items-center gap-x-4 gap-y-1.5 py-2.5 sm:grid-cols-[1fr_13rem_1fr]">
                    <span className="text-sm font-medium">{f.label} {!f.required && <span className="font-normal text-muted-foreground">(optional)</span>}</span>
                    <Select value={col === undefined ? NONE : String(col)} onValueChange={(v) => setMap(({ [f.key]: _, ...rest }) => (v === NONE ? rest : { ...rest, [f.key]: Number(v) }))}>
                      <SelectTrigger aria-label={`Column for ${f.label}`}><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value={NONE}>Not in this file</SelectItem>
                        {file.header.map((name, i) => <SelectItem key={i} value={String(i)}>{name.trim() || `Column ${i + 1}`}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    <span className="truncate text-[13px] text-muted-foreground">{eg !== undefined ? `such as ${eg.trim()}` : f.required ? <span className="text-destructive">Choose a column</span> : 'Left empty'}</span>
                  </li>
                );
              })}
            </ul>
            <div className="flex flex-wrap items-center justify-end gap-2">
              {unmatched.length > 0 && <p className="me-auto text-[13px] text-muted-foreground">{unmatched.map((f) => f.label).join(', ')} still {unmatched.length === 1 ? 'needs' : 'need'} a column.</p>}
              <Button type="button" variant="ghost" onClick={() => to(0)}>Back</Button>
              <Button type="button" disabled={unmatched.length > 0} onClick={check}>Check the {noun}</Button>
            </div>
          </>
        )}
        {step === 2 && file && (
          <>
            {h(badRows.size ? `${good.toLocaleString()} ready, ${badRows.size.toLocaleString()} to fix` : `All ${good.toLocaleString()} ${noun} are ready`, badRows.size ? `Correct them here, or go on and they are left out.` : undefined)}
            {listed.length > 0 && (
              <ul className="max-h-72 divide-y overflow-y-auto border-y">
                {/* ponytail: shows the first 100; page the list if files that broken turn out to be common */}
                {listed.slice(0, 100).map(({ r, key }) => {
                  const f = fields.find((x) => x.key === key)!;
                  const v = cell(file.body[r]!, key);
                  const text = problem(f, v);
                  return (
                    <li key={`${r}:${key}`} className="grid items-center gap-x-4 gap-y-1.5 py-2.5 sm:grid-cols-[4rem_13rem_1fr]">
                      <span className="text-[13px] tabular-nums text-muted-foreground">Row {r + 2}</span>
                      <Input aria-label={`${f.label}, row ${r + 2}`} aria-invalid={!!text} value={v} disabled={map[key] === undefined} onChange={(e) => change(r, key, e.target.value)} />
                      <span className={cn('flex items-center gap-1.5 text-[13px]', text ? 'text-destructive' : 'text-success')}>{text ?? <><CheckIcon className="size-3.5" /> Fixed</>}</span>
                    </li>
                  );
                })}
              </ul>
            )}
            {listed.length > 100 && <p className="text-[13px] text-muted-foreground">And {(listed.length - 100).toLocaleString()} more. It may be quicker to correct the file and choose it again.</p>}
            <div className="flex justify-end gap-2">
              <Button type="button" variant="ghost" onClick={() => to(1)}>Back</Button>
              <Button type="button" disabled={!good} onClick={finish}>Import {good.toLocaleString()} {noun}</Button>
            </div>
          </>
        )}
        {step === 3 && (
          <div className="grid justify-items-start gap-4">
            {h(`${done.toLocaleString()} ${noun} imported`, left ? `${left.toLocaleString()} ${left === 1 ? 'was' : 'were'} left out.` : undefined)}
            <Button type="button" variant="outline" onClick={() => { setFile(undefined); to(0); }}>Import another file</Button>
          </div>
        )}
      </div>
    </section>
  );
}

'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { EntryLines, EntryNumber, EntryText } from '@/components/ui/entry-lines';
import { formatCurrency } from '@/components/ui/format';
import { AlertCircleIcon, CheckCircleIcon } from '@/components/ui/icons';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export interface JournalLine { id: string; account: string; note: string; debit: number; credit: number }
export interface Journal { date: string; about: string; lines: JournalLine[] }

const paise = (n: number) => Math.round(n * 100) / 100;
const money = (n: number) => formatCurrency(n, { decimals: 2 });

/** Both sides added up, what is missing between them, and what still stops the entry from being saved. */
export function journalState(lines: readonly JournalLine[], accounts?: readonly string[]) {
  const debit = paise(lines.reduce((a, l) => a + l.debit, 0)), credit = paise(lines.reduce((a, l) => a + l.credit, 0)), gap = paise(debit - credit);
  const used = lines.filter((l) => l.account.trim() || l.debit || l.credit), bare = used.find((l) => !l.account.trim()), odd = accounts && used.find((l) => l.account.trim() && !accounts.includes(l.account));
  const empty = used.find((l) => !l.debit && !l.credit);
  const problem = bare ? `Line ${lines.indexOf(bare) + 1} has no account` : odd ? `There is no account called ${odd.account}` : empty ? `${empty.account} has no amount` : used.length < 2 ? 'An entry needs at least two lines' : gap ? `${money(Math.abs(gap))} more on ${gap > 0 ? 'debit' : 'credit'}` : undefined;
  return { debit, credit, gap, problem };
}

const blankLine = (gap = 0): JournalLine => ({ id: Math.random().toString(36).slice(2), account: '', note: '', debit: gap < 0 ? -gap : 0, credit: gap > 0 ? gap : 0 });

/**
 * A double entry: every amount is on one side, and both sides have to match before it can be saved.
 * A new line already holds what is missing, so the last amount never has to be worked out.
 */
export function JournalEntry({ accounts, defaultValue, onSave, className }: { /** The accounts to choose from. Leave out to allow any name. */ accounts?: readonly string[]; defaultValue?: Partial<Journal>; onSave?: (journal: Journal) => void; className?: string }) {
  const [v, setV] = React.useState<Journal>(() => ({ date: '', about: '', lines: [blankLine(), blankLine()], ...defaultValue }));
  React.useEffect(() => setV((x) => (x.date ? x : { ...x, date: new Date().toLocaleDateString('en-CA') })), []); // here, because a server may be in another time zone
  const [tried, setTried] = React.useState(false);
  const now = journalState(v.lines, accounts), field = 'grid min-w-0 gap-1.5 text-[13px] font-medium [&_input]:font-normal';
  return (
    <form className={cn('@container/journal w-full text-foreground', className)} noValidate onSubmit={(e) => { e.preventDefault(); setTried(true); if (!now.problem) onSave?.({ ...v, lines: v.lines.filter((l) => l.account.trim()) }); }}>
      <div className="grid gap-4 @lg/journal:grid-cols-[11rem_minmax(0,1fr)]">
        <label className={field}>Date<Input type="date" value={v.date} onChange={(e) => setV({ ...v, date: e.target.value })} /></label>
        <label className={field}>What it is for<Input value={v.about} autoComplete="off" onChange={(e) => setV({ ...v, about: e.target.value })} /></label>
      </div>
      <EntryLines
        className="mt-5" label="Journal lines" least={2} lines={v.lines} onLinesChange={(lines) => setV({ ...v, lines })} blank={() => blankLine(now.gap)}
        columns={[
          { key: 'account', label: 'Account', width: 'minmax(9rem, 1.2fr)', foot: 'Total', cell: (l, put, f) => <EntryText {...f} value={l.account} options={accounts} placeholder="Choose an account" aria-invalid={(tried && !!accounts && !!l.account && !accounts.includes(l.account)) || undefined} onChange={(e) => put({ account: e.target.value })} /> },
          { key: 'note', label: 'Note', wide: true, width: 'minmax(6rem, 1fr)', cell: (l, put, f) => <EntryText {...f} value={l.note} placeholder="Add a note" onChange={(e) => put({ note: e.target.value })} /> },
          { key: 'debit', label: 'Debit', width: 'minmax(7rem, 9rem)', end: true, foot: money(now.debit), cell: (l, put, f) => <EntryNumber {...f} value={l.debit} onValueChange={(debit) => put({ debit, ...(debit && { credit: 0 }) })} /> },
          { key: 'credit', label: 'Credit', width: 'minmax(7rem, 9rem)', end: true, foot: money(now.credit), cell: (l, put, f) => <EntryNumber {...f} value={l.credit} onValueChange={(credit) => put({ credit, ...(credit && { debit: 0 }) })} /> },
        ]}
      />
      <div className="mt-4 flex flex-wrap items-center justify-end gap-x-8 gap-y-3 text-sm">
        <p role="status" className="me-auto flex items-center gap-2 font-medium [&_svg]:size-4 [&_svg]:shrink-0">{!now.problem ? <><CheckCircleIcon className="text-success" />Both sides match</> : now.gap || tried ? <><AlertCircleIcon className="text-destructive" />{now.problem}</> : ''}</p>
        <Button type="submit">Save the entry</Button>
      </div>
    </form>
  );
}

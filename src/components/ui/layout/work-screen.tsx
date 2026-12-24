'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Drawer } from '@/components/ui/drawer';
import { formatCurrency } from '@/components/ui/format';
import { ArrowDownIcon, ArrowUpIcon, CheckCircleIcon, DownloadIcon, XIcon } from '@/components/ui/icons';
import { SearchInput } from '@/components/ui/search-input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Toaster, toast } from '@/components/ui/toast';

export type WorkTone = 'good' | 'bad' | 'warn' | 'plain';
/** Something to press. `kind` is what your code gets, `done` is what the person reads after it. */
export interface WorkAct { kind: string; label: string; done: string }
export interface WorkRow {
  id: string;
  /** The column or columns this row belongs to: picking one leaves only its rows. */
  group: string | readonly string[];
  name: string; more: string;
  /** What the second cell says, and the number it sorts by. */
  when: string; whenAt: number;
  state: string; tone: WorkTone;
  /** What the last cell says, and the number it sorts by and exports. */
  value: string; n: number;
  /** Shown when the row is opened. */
  facts: readonly (readonly [string, string])[];
  act?: WorkAct;
}
export interface WorkColumn { key: string; label: string; full: string; value: number; /** What to compare the column with. */ mark?: number; tone?: WorkTone; /** Not here yet: no column, and it cannot be picked. */ quiet?: boolean }
/** One figure at the top, and everything behind it. */
export interface WorkView {
  id: string; label: string;
  /** Heading of the table, if it lists more than the figure counts. */
  list?: string;
  value: string; note: string; up?: boolean; tone: WorkTone;
  /** The figure in one plain sentence. */
  says: string;
  /** What the mark on each column means. */
  mark?: string;
  /** Draw the running total, and this total at the end if there is a target. */
  climb?: boolean; goal?: number;
  money?: boolean; unit?: string;
  heads: readonly [string, string, string, string];
  columns: WorkColumn[];
  rows: WorkRow[];
  none: string;
  /** Newest or largest first. */
  down?: boolean;
  /** Your own drawing instead of the columns. The columns still name what can be picked. */
  chart?: (at: { picked?: string; onPick: (key?: string) => void; onOpen: (row: string) => void }) => React.ReactNode;
}
/** A kind of decision that waits. `view` is where all of them are listed. */
export interface WorkNeed { name: string; view?: string; items: { id: string; title: string; more: string; act: WorkAct; no?: WorkAct }[] }

const dots: Record<WorkTone, string> = { good: 'bg-success', bad: 'bg-destructive', warn: 'bg-warning', plain: 'bg-muted-foreground/50' };
const link = 'rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring';

/** One round number at or above the tallest column, so the scale reads well. */
const roundUp = (n: number, whole: boolean) => { const p = 10 ** Math.floor(Math.log10(Math.max(n, 1))); return (whole ? [2, 4, 6, 8, 10] : [1, 1.5, 2, 3, 4, 5, 6, 8, 10]).map((m) => m * p).find((m) => m >= n)!; };
/** Safe for spreadsheets: quotes are doubled, and a cell cannot start a formula. */
export const csvCell = (v: string | number) => { const s = String(v); return `"${(typeof v === 'string' && /^[=+\-@\t\r]/.test(s) ? `'${s}` : s).replace(/"/g, '""')}"`; };
/** Downloads rows as a CSV file. The first row is the heading. */
export const saveCsv = (name: string, rows: readonly (readonly (string | number)[])[]) => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([rows.map((r) => r.map(csvCell).join(',')).join('\r\n')], { type: 'text/csv' }));
  a.download = `${name}.csv`; a.click(); URL.revokeObjectURL(a.href);
};

/** Columns you can pick, with the period before as a mark, or a running total with its target. */
export function WorkChart({ view, picked, onPick }: { view: WorkView; picked?: string; onPick: (key?: string) => void }) {
  const [over, setOver] = React.useState<string>();
  const cols = view.columns, many = cols.length > 14, lit = over ?? picked;
  const text = (n: number) => (view.money ? formatCurrency(n, { compact: true }) : `${Math.round(n * 10) / 10}${view.unit ?? ''}`);
  let a = 0, b = 0;
  const run = cols.map((c) => ({ now: (a += c.value), was: (b += c.mark ?? 0) })), last = cols.filter((c) => !c.quiet).length - 1;
  const most = Math.max(1, ...cols.map((c) => c.value));
  const top = roundUp(view.climb ? Math.max(a, b, view.goal ?? 0) : Math.max(most, ...cols.map((c) => c.mark ?? 0)), !view.money);
  const x = (i: number) => ((i + 0.5) / cols.length) * 100, y = (n: number) => 100 - (n / top) * 100;
  const line = (of: 'now' | 'was', to: number) => run.slice(0, to + 1).map((r, i) => `${i ? 'L' : 'M'}${x(i)} ${y(r[of])}`).join('');
  const walk = (e: React.KeyboardEvent<HTMLElement>) => {
    const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!by) return;
    e.preventDefault();
    const all = [...e.currentTarget.querySelectorAll<HTMLElement>('button')];
    all[all.indexOf(e.target as HTMLElement) + by]?.focus();
  };
  return (
    <div className="text-xs text-muted-foreground tabular-nums">
      <div className="relative">
        {[1, 0.5, 0].map((p) => <span key={p} aria-hidden className={cn('absolute inset-x-0 border-t', p && 'border-dashed')} style={{ top: `${(1 - p) * 15}rem` }}>{p > 0 && <span className="absolute bottom-0.5 start-0">{text(top * p)}</span>}</span>)}
        {view.climb && last >= 0 && (
          <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-60 w-full overflow-visible text-primary rtl:-scale-x-100 [&_path]:[vector-effect:non-scaling-stroke]" fill="none" strokeLinejoin="round" strokeLinecap="round">
            <path d={line('was', cols.filter((c) => c.mark !== undefined).length - 1)} className="stroke-muted-foreground/60" strokeWidth={1.5} />
            <path d={`${line('now', last)}L${x(last)} 100L${x(0)} 100Z`} className="fill-primary/8" />
            {view.goal && last < cols.length - 1 && <path d={`M${x(last)} ${y(run[last]!.now)}L${x(cols.length - 1)} ${y(view.goal)}`} stroke="currentColor" strokeWidth={1.5} strokeDasharray="2 5" />}
            <path d={line('now', last)} stroke="currentColor" strokeWidth={2.5} />
          </svg>
        )}
        <div role="group" aria-label={`${view.label}. Arrow keys move along the chart, Enter filters the table.`} onKeyDown={walk} onPointerLeave={() => setOver(undefined)} className={cn('relative flex', view.climb ? 'h-[19rem]' : 'h-60')}>
          {cols.map((c, i) => {
            const on = c.key === lit, at = view.climb ? y(run[i]!.now) * 0.15 : 0;
            return (
              <button key={c.key} type="button" tabIndex={(picked ? c.key === picked : !i) ? 0 : -1} disabled={c.quiet} aria-pressed={c.key === picked} aria-label={`${c.full}, ${text(c.value)}`}
                onClick={() => onPick(c.key === picked ? undefined : c.key)} onPointerEnter={() => setOver(c.quiet ? undefined : c.key)} onFocus={() => setOver(c.key)} onBlur={() => setOver(undefined)}
                className="relative flex h-full min-w-0 flex-1 items-end justify-center rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <span className={cn('max-w-14 rounded-t-[4px] transition-[height,opacity] duration-(--dur-base) ease-out', c.tone === 'bad' ? 'bg-destructive' : c.tone === 'warn' ? 'bg-warning' : 'bg-primary', many ? 'w-[64%]' : 'w-[52%]', (view.climb ? !on : lit && !on) && 'opacity-30')} style={{ height: view.climb ? `${(Math.max(0, c.value) / most) * 2.75}rem` : `${Math.max(c.value > 0 ? 1.5 : 0, (c.value / top) * 100)}%` }} />
                {!view.climb && !!c.mark && <span aria-hidden className="absolute h-0.5 w-[68%] max-w-18 rounded-full bg-foreground/70 ring-2 ring-background" style={{ bottom: `${(c.mark / top) * 100}%` }} />}
                {(on || (view.climb && i === last && !lit)) && view.climb && <>{on && <span className="absolute top-0 h-60 border-s border-foreground/30" />}<span className="absolute size-3 -translate-y-1/2 rounded-full bg-primary ring-[3px] ring-background" style={{ top: `${at}rem` }} /></>}
                {on && (
                  <span className={cn('pointer-events-none absolute z-10 grid gap-0.5 whitespace-nowrap rounded-lg bg-foreground px-3 py-2 text-start text-xs text-background shadow-lg', i < cols.length / 2 ? 'start-1/2 ms-3' : 'end-1/2 me-3')} style={view.climb ? { top: `${Math.max(0, Math.min(at - 2, 9))}rem` } : { bottom: `${Math.min(76, (c.value / top) * 100)}%` }}>
                    <b className="font-semibold">{c.full}</b>
                    {view.climb ? <><span>{text(c.value)} {many ? 'that day' : 'then'}</span><span>{text(run[i]!.now)} so far</span>{c.mark !== undefined && <span className="opacity-75">{text(run[i]!.was)} by then in {view.mark!.replace(/^The /, 'the ')}</span>}</> : <><span>{text(c.value)}</span>{!!c.mark && view.mark && <span className="opacity-75">{view.mark}: {text(c.mark)}</span>}</>}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
      <div aria-hidden className="mt-2 flex border-t pt-2">{cols.map((c, i) => <span key={c.key} className={cn('min-w-0 flex-1 text-center leading-tight', c.key === lit && 'font-medium text-foreground', many ? 'whitespace-nowrap' : 'line-clamp-2 px-0.5')}>{many && i % 5 ? '' : c.label}</span>)}</div>
      {view.mark && <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1">
        {view.climb && <span className="flex items-center gap-2"><span className="h-0.5 w-4 rounded-full bg-primary" />Running total</span>}
        <span className="flex items-center gap-2"><span className={cn('h-0.5 w-4 rounded-full', view.climb ? 'bg-muted-foreground/60' : 'bg-foreground/70')} />{view.mark}</span>
        {view.goal && <span className="flex items-center gap-2"><span className="w-4 border-t-2 border-dotted border-primary" />To reach {text(view.goal)}</span>}
      </div>}
    </div>
  );
}

/**
 * A screen for daily work: a few figures, each with a chart, a plain sentence and the rows behind it, and beside them what waits for a decision.
 * You work out the figures from your own rows; this shows them, filters, sorts, searches, exports and opens a row.
 */
export function WorkScreen({ title, tools, views, needs = [], file = '', onAct, className }: { title: React.ReactNode; /** Filters beside the title. */ tools?: React.ReactNode; views: WorkView[]; needs?: WorkNeed[]; /** Added to the name of an exported file, such as the date. */ file?: string; onAct?: (kind: string, id: string) => void; className?: string }) {
  const [tab, setTab] = React.useState(views[0]!.id);
  const [group, setGroup] = React.useState<string>();
  const [find, setFind] = React.useState('');
  const first = (v: WorkView) => ({ by: 'whenAt' as 'name' | 'whenAt' | 'n', down: !!v.down });
  const [sort, setSort] = React.useState(() => first(views[0]!));
  const [rowsShown, setRowsShown] = React.useState(8);
  const [openId, setOpenId] = React.useState<string>();
  const id = React.useId();

  const view = views.find((v) => v.id === tab) ?? views[0]!;
  const picked = view.columns.find((c) => c.key === group);
  const open = view.rows.find((r) => r.id === openId);
  const q = find.trim().toLowerCase();
  const rows = view.rows.filter((r) => (!picked || r.group === picked.key || (typeof r.group !== 'string' && r.group.includes(picked.key))) && (!q || `${r.name} ${r.more} ${r.state}`.toLowerCase().includes(q)))
    .sort((a, b) => (sort.by === 'name' ? a.name.localeCompare(b.name) : a[sort.by] === b[sort.by] ? 0 : a[sort.by] < b[sort.by] ? -1 : 1) * (sort.down ? -1 : 1));
  const pick = (key?: string) => { setGroup(key); setRowsShown(8); };
  const go = (to: string) => { setTab(to); pick(); setFind(''); setSort(first(views.find((v) => v.id === to) ?? view)); };
  const press = (a: WorkAct, key: string) => { setOpenId(undefined); toast.success(a.done); onAct?.(a.kind, key); };
  const save = () => saveCsv([view.label.toLowerCase().replace(/ /g, '-'), file].filter(Boolean).join('-'), [['Number', view.heads[0], 'Details', ...view.heads.slice(1)], ...rows.map((r) => [r.id, r.name, r.more, r.when, r.state, r.n])]);
  const onTabKey = (e: React.KeyboardEvent) => {
    const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!by) return;
    e.preventDefault();
    const to = views[(views.indexOf(view) + by + views.length) % views.length]!; go(to.id); document.getElementById(`${id}-${to.id}`)?.focus();
  };
  const waiting = needs.filter((n) => n.items.length), total = waiting.reduce((a, n) => a + n.items.length, 0);

  const state = (r: WorkRow) => <span className="inline-flex items-center gap-2"><span aria-hidden className={cn('size-1.5 shrink-0 rounded-full', dots[r.tone])} />{r.state}</span>;
  const head = (label: string, by: 'name' | 'whenAt' | 'n', className?: string) => (
    <TableHead aria-sort={sort.by === by ? (sort.down ? 'descending' : 'ascending') : 'none'} className={cn('px-0 pe-4 text-xs normal-case tracking-normal', className)}>
      <button type="button" onClick={() => setSort({ by, down: sort.by === by ? !sort.down : by !== 'name' })} className={cn('inline-flex items-center gap-1 hover:text-foreground', link, sort.by === by && 'text-foreground')}>{label}{sort.by === by && (sort.down ? <ArrowDownIcon className="size-3" /> : <ArrowUpIcon className="size-3" />)}</button>
    </TableHead>
  );

  return (
    <div className={cn('@container/page w-full overflow-hidden bg-background text-foreground', className)}>
      <Toaster />
      <div className="grid @5xl/page:grid-cols-[minmax(0,1fr)_20.5rem] @5xl/page:grid-rows-[auto_1fr]">
        <div className="min-w-0 px-4 pt-6 @3xl/page:px-8">
          <header className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <h1 className="me-auto text-xl font-semibold tracking-tight">{title}</h1>
            {tools}
          </header>

          <div role="tablist" aria-label="Figures" onKeyDown={onTabKey} className="-mx-4 mt-7 flex overflow-x-auto border-b px-4 [scrollbar-width:none] @3xl/page:mx-0 @3xl/page:px-0">
            {views.map((v) => (
              <button key={v.id} id={`${id}-${v.id}`} type="button" role="tab" aria-selected={v === view} aria-controls={`${id}-panel`} tabIndex={v === view ? 0 : -1} onClick={() => go(v.id)}
                className={cn('group relative shrink-0 grow basis-36 pb-4 pe-5 text-start after:absolute after:inset-x-0 after:bottom-0 after:me-5 after:h-0.5 after:rounded-full after:bg-primary after:opacity-0 after:transition-opacity aria-selected:after:opacity-100', link)}>
                <span className="block text-[13px] text-muted-foreground transition-colors group-hover:text-foreground group-aria-selected:font-medium group-aria-selected:text-primary">{v.label}</span>
                <span className="mt-1 block text-[1.75rem] font-semibold leading-none tracking-tight tabular-nums">{v.value}</span>
                <span className={cn('mt-2 flex items-center gap-1 whitespace-nowrap text-xs', v.tone === 'bad' ? 'text-destructive' : v.tone === 'good' ? 'text-success' : 'text-muted-foreground')}>{v.up !== undefined ? v.up ? <ArrowUpIcon className="size-3" /> : <ArrowDownIcon className="size-3" /> : v.tone !== 'plain' && <span className={cn('size-1.5 rounded-full', dots[v.tone])} />}{v.note}</span>
              </button>
            ))}
          </div>

          <section id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-${view.id}`} className="pt-8">
            <p className="max-w-[40ch] text-2xl font-semibold leading-snug tracking-tight text-balance @3xl/page:text-[1.75rem]">{view.says}</p>
            <div className="mt-7">{!view.columns.length ? <p className="py-10 text-sm text-muted-foreground">{view.none}</p> : view.chart ? view.chart({ picked: picked?.key, onPick: pick, onOpen: setOpenId }) : <WorkChart key={view.id} view={view} picked={picked?.key} onPick={pick} />}</div>
          </section>
        </div>

        <aside aria-label="Needs you" className="mt-10 bg-muted/70 px-4 py-6 @3xl/page:px-8 @5xl/page:row-span-2 @5xl/page:mt-0 @5xl/page:px-6">
          <h2 className="flex items-baseline gap-2 text-xl font-semibold tracking-tight">Needs you <span className="text-sm font-normal text-muted-foreground tabular-nums">{total}</span></h2>
          {!total && <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground"><CheckCircleIcon className="size-4 text-success" />Nothing is waiting for you.</p>}
          <div className="grid @3xl/page:grid-cols-2 @3xl/page:gap-x-10 @5xl/page:grid-cols-1">
            {waiting.map((n) => (
              <section key={n.name} aria-labelledby={`${id}-${n.name}`} className="mt-7">
                <h3 id={`${id}-${n.name}`} className="flex items-center justify-between text-xs font-medium text-muted-foreground">{n.name}{n.view && n.items.length > 3 && <button type="button" onClick={() => go(n.view!)} className={cn('text-primary hover:underline', link)}>All {n.items.length}</button>}</h3>
                <ul className="mt-1.5">
                  {n.items.slice(0, 3).map((i) => (
                    <li key={i.id} className="flex items-center gap-2 py-2">
                      <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium" title={i.title}>{i.title}</span><span className="block truncate text-xs text-muted-foreground" title={i.more}>{i.more}</span></span>
                      {i.no && <Button variant="ghost" size="icon-sm" aria-label={`${i.no.label}, ${i.title}`} onClick={() => press(i.no!, i.id)}><XIcon /></Button>}
                      <Button variant={i.no ? 'primary' : 'soft'} size="xs" className={i.no ? undefined : 'text-accent-foreground'} aria-label={`${i.act.label}, ${i.title}`} onClick={() => press(i.act, i.id)}>{i.act.label}</Button>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </aside>

        <section aria-labelledby={`${id}-rows`} className="min-w-0 px-4 pb-8 pt-10 @3xl/page:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <h2 id={`${id}-rows`} className="me-auto flex items-center gap-2 text-base font-semibold tracking-tight">{view.list ?? view.label}
              {picked && <button type="button" onClick={() => pick()} className={cn('inline-flex items-center gap-1 bg-accent px-2 py-0.5 text-xs font-medium text-accent-foreground', link)}>{picked.full}<XIcon className="size-3" /><span className="sr-only">Clear</span></button>}
              <span className="text-sm font-normal text-muted-foreground tabular-nums">{rows.length}</span>
            </h2>
            <SearchInput value={find} onValueChange={setFind} placeholder="Search" aria-label={`Search ${(view.list ?? view.label).toLowerCase()}`} className="w-full @xl/page:w-60" />
            <Button variant="ghost" size="sm" onClick={save} disabled={!rows.length}><DownloadIcon />Export</Button>
          </div>
          <Table className="mt-3 text-sm" aria-labelledby={`${id}-rows`}>
            <TableHeader><TableRow className="hover:bg-transparent">{head(view.heads[0], 'name')}{head(view.heads[1], 'whenAt', '@max-xl/page:hidden')}<TableHead className="px-0 pe-4 text-xs normal-case tracking-normal @max-xl/page:hidden">{view.heads[2]}</TableHead>{head(view.heads[3], 'n', 'pe-0 text-end')}</TableRow></TableHeader>
            <TableBody>
              {rows.slice(0, rowsShown).map((r) => (
                <TableRow key={r.id} onClick={() => setOpenId(r.id)} className="group cursor-pointer">
                  <TableCell className="max-w-64 px-0 pe-4"><button type="button" onClick={(e) => { e.stopPropagation(); setOpenId(r.id); }} className={cn('block max-w-full truncate font-medium group-hover:text-primary', link)}>{r.name}</button><span className="block truncate text-xs text-muted-foreground"><span className="@xl/page:hidden">{r.when}, </span>{r.more}</span></TableCell>
                  <TableCell className="whitespace-nowrap px-0 pe-4 tabular-nums text-muted-foreground @max-xl/page:hidden">{r.when}</TableCell>
                  <TableCell className="whitespace-nowrap px-0 pe-4 @max-xl/page:hidden">{state(r)}</TableCell>
                  <TableCell className="px-0 text-end font-medium tabular-nums">{r.value}<span className="block text-xs font-normal @xl/page:hidden">{state(r)}</span></TableCell>
                </TableRow>
              ))}
              {!rows.length && <TableRow className="hover:bg-transparent"><TableCell colSpan={4} className="px-0 py-10 text-muted-foreground">{q ? `Nothing matches "${find}".` : view.none}</TableCell></TableRow>}
            </TableBody>
          </Table>
          {rows.length > rowsShown && <Button variant="ghost" size="sm" className="-ms-3 mt-2" onClick={() => setRowsShown(rowsShown + 20)}>Show {Math.min(20, rows.length - rowsShown)} more</Button>}
        </section>
      </div>

      <Drawer open={!!open} onOpenChange={(o) => !o && setOpenId(undefined)} side="right" title={open?.name ?? ''} description={open?.more}>
        {open && (
          <>
            <p className="text-4xl font-semibold tracking-tight tabular-nums">{open.value}</p>
            <p className="mt-2 flex items-center gap-2 text-sm"><span aria-hidden className={cn('size-1.5 rounded-full', dots[open.tone])} />{open.state}</p>
            <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-sm">{open.facts.map(([k, v]) => <React.Fragment key={k}><dt className="text-muted-foreground">{k}</dt><dd className="text-end font-medium tabular-nums">{v}</dd></React.Fragment>)}</dl>
            {open.act && <Button className="mt-8 w-full" onClick={() => press(open.act!, open.id)}>{open.act.label}</Button>}
          </>
        )}
      </Drawer>
    </div>
  );
}

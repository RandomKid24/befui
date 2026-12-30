'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { ChangelogText } from '@/components/ui/changelog';
import { Checkbox } from '@/components/ui/checkbox';
import { CheckIcon } from '@/components/ui/icons';
import { Segmented } from '@/components/ui/segmented';
import { cn } from '@/lib/utils';

export interface UpdateTask {
  id: string;
  text: string;
  /** What goes wrong if nobody does it. */
  why?: string;
  /** Department or module, like Accounts. */
  area: string;
  owner?: string;
  /** ISO date, 2027-01-08. */
  due?: string;
  done?: boolean;
}
export interface UpdateChange {
  id: string;
  area: string;
  /** The screen people know it by. */
  screen: string;
  /** How it works today. Leave it out for something that did not exist. */
  was?: string;
  now: string;
  /** `everyone`: it is simply there. `setup`: it stays off until an admin turns it on. */
  rollout?: 'everyone' | 'setup';
  href?: string;
}
export interface UpdateBriefProps {
  title: string;
  /** ISO date the update goes live. */
  live: string;
  /** What people will notice at that moment: hours, read-only time, who to call. */
  notice?: React.ReactNode;
  tasks: UpdateTask[];
  changes: UpdateChange[];
  /** The reader's own department: the brief opens on it. */
  defaultArea?: string;
  /** ISO date to count from. Today, unless you say otherwise. */
  today?: string;
  onTaskChange?: (id: string, done: boolean) => void;
  /** Shows a button for "I have read this", for places that must be able to prove it. */
  onRead?: () => void;
  /** They confirmed earlier. */
  read?: boolean;
  className?: string;
}

const ALL = '*';
const at = (iso: string) => new Date(`${iso}T00:00:00Z`);
const day = (iso: string) => at(iso).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });
const left = (from: string, to: string) => Math.round((+at(to) - +at(from)) / 864e5);
const inDays = (n: number) => (n === 0 ? 'today' : n === 1 ? 'tomorrow' : n > 1 ? `in ${n} days` : n === -1 ? 'yesterday' : `${-n} days ago`);

/** The reader's own calendar day. Empty on the server and on the first draw, so both agree. */
function useToday(given?: string) {
  const [day, setDay] = React.useState('');
  React.useEffect(() => { const d = new Date(); setDay(new Date(+d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10)); }, []);
  return given ?? day;
}

/**
 * What an update means for the people who work in the system: what they have to do before it goes live, by when and who,
 * then every screen that changes, as it is now and as it will be. It opens on the reader's own department.
 * For a history of versions use Changelog; for who changed which record use an audit log.
 */
export function UpdateBrief({ title, live, notice, tasks, changes, defaultArea, today, onTaskChange, onRead, read = false, className }: UpdateBriefProps) {
  const uid = React.useId();
  const now = useToday(today);
  const [ticked, setTicked] = React.useState<Record<string, boolean>>({}); // only what was pressed here; the rest follows the props
  const [confirmed, setConfirmed] = React.useState(false);
  const areas = [...new Set([...tasks, ...changes].map((x) => x.area))];
  const [picked, setArea] = React.useState(defaultArea ?? ALL);
  const area = areas.includes(picked) ? picked : ALL;
  const mine = <T extends { area: string }>(list: T[]) => (area === ALL ? list : list.filter((x) => x.area === area));
  const isDone = (t: UpdateTask) => ticked[t.id] ?? t.done ?? false;
  const todo = [...mine(tasks)].sort((a, b) => (a.due ?? '9').localeCompare(b.due ?? '9'));
  const rows = mine(changes);
  const done = todo.filter(isDone).length;
  const cols = '@2xl:grid-cols-[10rem_minmax(0,1fr)_minmax(0,1.15fr)] @2xl:gap-x-6';
  const h = 'text-base font-semibold tracking-tight';

  return (
    <section aria-label={title} className={cn('@container w-full', className)}>
      <h2 className="text-balance text-2xl font-semibold leading-tight tracking-tight">{title}</h2>
      <p className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">
        <span className="font-medium text-foreground">{now && left(now, live) < 0 ? 'Went live' : 'Goes live'} <time dateTime={live}>{day(live)}</time>{now && `, ${inDays(left(now, live))}`}.</span> {notice}
      </p>
      {areas.length > 1 && (
        <Segmented
          className="mt-4 max-w-full overflow-x-auto" value={area} onValueChange={setArea}
          options={[{ value: ALL, label: 'Everyone' }, ...areas.map((a) => ({ value: a, label: a }))]}
        />
      )}

      <div className="mt-6 flex items-baseline justify-between gap-4">
        <h3 className={h}>Do this before {day(live)}</h3>
        {todo.length > 0 && <p aria-live="polite" className="text-[13px] tabular-nums text-muted-foreground">{done} of {todo.length} done</p>}
      </div>
      {todo.length ? (
        <ul className="mt-2 divide-y rounded-lg border bg-card">
          {todo.map((t) => {
            const ok = isDone(t), n = now && t.due ? left(now, t.due) : undefined, late = !ok && n !== undefined && n < 0;
            return (
              <li key={t.id} className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 px-4 py-3 @2xl:grid-cols-[auto_minmax(0,1fr)_auto]">
                <Checkbox id={`${uid}${t.id}`} className="mt-1" checked={ok} onCheckedChange={(v) => { setTicked((s) => ({ ...s, [t.id]: v === true })); onTaskChange?.(t.id, v === true); }} />
                <div className="min-w-0">
                  <label htmlFor={`${uid}${t.id}`} className={cn('cursor-pointer text-[15px] font-medium leading-6', ok && 'text-muted-foreground line-through decoration-muted-foreground/50')}>{t.text}</label>
                  {t.why && !ok && <p className="text-sm leading-relaxed text-muted-foreground"><ChangelogText>{t.why}</ChangelogText></p>}
                </div>
                <p className="col-start-2 text-[13px] leading-6 text-muted-foreground @2xl:col-start-3 @2xl:text-end">
                  {ok ? <span className="font-medium text-success">Done</span> : t.due && <span className={cn('font-medium', late ? 'text-destructive' : n !== undefined && n <= 2 ? 'text-warning' : 'text-foreground')}>{late ? 'Late, was due' : 'By'} {day(t.due)}</span>}
                  <span className="@2xl:block"><span className="@2xl:hidden"> · </span>{[t.owner, area === ALL && t.area].filter(Boolean).join(', ')}</span>
                </p>
              </li>
            );
          })}
        </ul>
      ) : <p className="mt-2 rounded-lg border bg-card px-4 py-3 text-sm text-muted-foreground">Nothing to do{area !== ALL && ` for ${area}`}. The update arrives by itself.</p>}

      <h3 className={cn(h, 'mt-8')}>What will be different</h3>
      {rows.length ? (
        <div className="mt-2 overflow-hidden rounded-lg border bg-card">
          <div aria-hidden className={cn('hidden border-b bg-muted/60 px-4 py-2 text-[13px] font-medium text-muted-foreground @2xl:grid', cols)}><span>Screen</span><span>Until now</span><span>From {day(live)}</span></div>
          <ul className="divide-y">
            {rows.map((c) => (
              <li key={c.id} className={cn('grid gap-y-2 px-4 py-3.5 text-sm leading-relaxed', cols)}>
                <div>
                  {c.href ? <a href={c.href} className="rounded-sm font-medium underline decoration-border underline-offset-4 outline-none hover:text-primary hover:decoration-primary focus-visible:ring-2 focus-visible:ring-ring/50">{c.screen}</a> : <p className="font-medium">{c.screen}</p>}
                  {area === ALL && <p className="text-[13px] text-muted-foreground">{c.area}</p>}
                </div>
                <p className="text-muted-foreground"><span className="font-medium @2xl:sr-only">Until now: </span>{c.was ? <ChangelogText>{c.was}</ChangelogText> : 'Not there yet'}</p>
                <div>
                  <p><span className="font-medium @2xl:sr-only">After: </span><ChangelogText>{c.now}</ChangelogText></p>
                  {c.rollout === 'setup' && <p className="mt-1 text-[13px] font-medium text-warning">Off until an admin turns it on</p>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      ) : <p className="mt-2 rounded-lg border bg-card px-4 py-3 text-sm text-muted-foreground">No screen changes{area !== ALL && ` for ${area}`}.</p>}

      {(onRead || read) && (
        <div className="mt-5 flex flex-wrap items-center gap-3" aria-live="polite">
          {read || confirmed
            ? <p className="flex h-9 items-center gap-1.5 text-sm font-medium text-success"><CheckIcon className="size-4" /> You have confirmed that you read this</p>
            : <Button onClick={() => { setConfirmed(true); onRead?.(); }}>I have read this</Button>}
        </div>
      )}
    </section>
  );
}

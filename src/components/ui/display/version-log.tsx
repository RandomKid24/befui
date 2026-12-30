'use client';

import * as React from 'react';
import { ChangelogText } from '@/components/ui/changelog';
import { ChevronDownIcon } from '@/components/ui/icons';
import { Segmented } from '@/components/ui/segmented';
import { cn } from '@/lib/utils';

export type VersionKind = 'added' | 'changed' | 'fixed' | 'removed';
export interface VersionEntry {
  kind: VersionKind;
  text: React.ReactNode;
  /** Anything shown under the text: chips, links, a screenshot. */
  extra?: React.ReactNode;
}
export interface VersionRelease {
  version: string;
  /** ISO date (2026-10-08) is formatted for you; any other string is shown as is. */
  date: string;
  title?: string;
  entries: VersionEntry[];
}

const tone = { added: 'text-success', changed: 'text-info', fixed: 'text-warning', removed: 'text-destructive' } as const;
const kinds: VersionKind[] = ['added', 'changed', 'fixed', 'removed'];
const label = (k: string) => k[0]!.toUpperCase() + k.slice(1);
const fmtDate = (d: string) => (/^\d{4}-\d{2}-\d{2}$/.test(d) ? new Date(`${d}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : d);

function Release({ r, latest, open, onToggle, kind }: { r: VersionRelease; latest: boolean; open: boolean; onToggle: () => void; kind: 'all' | VersionKind }) {
  const id = React.useId();
  const groups = kinds.map((k) => [k, r.entries.filter((e) => e.kind === k && (kind === 'all' || kind === k))] as const).filter(([, list]) => list.length > 0);
  if (!groups.length) return null;
  return (
    <li className="border-t last:border-b">
      <h3>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={onToggle} className="group grid w-full grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-0.5 rounded-md py-4 text-start outline-none focus-visible:ring-2 focus-visible:ring-ring/40 @xl:grid-cols-[6.5rem_minmax(0,1fr)_auto]">
          <span className="flex items-baseline gap-2.5 @xl:block">
            <span className="font-mono text-[15px] font-semibold">{r.version}</span>
            <span className="text-[13px] font-normal text-muted-foreground @xl:block"><time>{fmtDate(r.date)}</time></span>
            {latest && <span className="text-[13px] font-medium text-primary @xl:block">Latest</span>}
          </span>
          <span className="min-w-0 @max-xl:col-start-1 @max-xl:row-start-2">
            <span className="block text-balance text-lg font-semibold leading-snug tracking-tight transition-colors group-hover:text-primary">{r.title ?? `Version ${r.version}`}</span>
            <span className="mt-0.5 flex flex-wrap gap-x-3 text-[13px] font-normal text-muted-foreground">{groups.map(([k, list]) => <span key={k} className="tabular-nums">{list.length} {k}</span>)}</span>
          </span>
          <ChevronDownIcon className={cn('size-4 self-center text-muted-foreground transition-transform duration-(--dur-base) motion-reduce:transition-none @max-xl:col-start-2 @max-xl:row-span-2 @max-xl:row-start-1', open && 'rotate-180')} />
        </button>
      </h3>
      <div id={id} inert={!open} className="grid transition-[grid-template-rows] duration-(--dur-medium) ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none" style={{ gridTemplateRows: open ? '1fr' : '0fr' }}>
        <div className={cn('overflow-hidden transition-opacity duration-(--dur-medium) motion-reduce:transition-none', !open && 'opacity-0')}>
          <div className="grid gap-5 pb-7 pt-1 @xl:ps-[7.5rem]">
            {groups.map(([k, list]) => (
              <section key={k} aria-label={`${label(k)}, ${r.version}`} className="grid gap-x-3 gap-y-1 @xl:grid-cols-[4.75rem_minmax(0,1fr)]">
                <h4 className={cn('text-sm font-semibold leading-6', tone[k])}>{label(k)}</h4>
                <ul className="grid gap-3">
                  {list.map((e, i) => (
                    <li key={i} className="grid gap-1.5 text-[15px] leading-6 text-foreground/90 [overflow-wrap:anywhere]">
                      <p><ChangelogText>{e.text}</ChangelogText></p>
                      {e.extra}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </div>
    </li>
  );
}

/**
 * Version history as one line per release: version, date, title and how much changed. Open a line to read it.
 * The filter keeps only what was added, changed, fixed or removed, and opens every release that has some.
 * `openCount` releases start open (the newest first). For release notes with pictures that people read top to bottom, use Changelog.
 */
export function VersionLog({ releases, openCount = 1, showFilter = true, className }: { releases: VersionRelease[]; openCount?: number; showFilter?: boolean; className?: string }) {
  const [kind, setKind] = React.useState<'all' | VersionKind>('all');
  const first = () => new Set(releases.slice(0, openCount).map((r) => r.version));
  const [open, setOpen] = React.useState<Set<string>>(first);
  const present = kinds.filter((k) => releases.some((r) => r.entries.some((e) => e.kind === k)));
  const flip = (v: string) => setOpen((s) => { const n = new Set(s); if (!n.delete(v)) n.add(v); return n; });
  // someone who asks for the fixes wants to read them, not open them one by one
  const pick = (k: 'all' | VersionKind) => { setKind(k); setOpen(k === 'all' ? first() : new Set(releases.map((r) => r.version))); };

  return (
    <div className={cn('@container w-full', className)}>
      {showFilter && present.length > 1 && (
        <Segmented<'all' | VersionKind>
          aria-label="Kind of change" className="mb-4 max-w-full overflow-x-auto" value={kind} onValueChange={pick}
          options={[{ value: 'all', label: 'Everything' }, ...present.map((k) => ({ value: k, label: label(k) }))]}
        />
      )}
      <ol>
        {releases.map((r, i) => <Release key={r.version} r={r} latest={i === 0} open={open.has(r.version)} onToggle={() => flip(r.version)} kind={kind} />)}
      </ol>
    </div>
  );
}

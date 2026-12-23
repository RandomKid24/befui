'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { AlertIcon, CheckCircleIcon, XCircleIcon } from '@/components/ui/icons';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

// An outage read backwards: one time cursor drives the service map, the strips and the log, so you can see what failed first and what it took down.
type Service = { id: string; x: number; y: number; calls: string[]; from?: number; peak?: number; owner: string };
const SERVICES: Service[] = [
  { id: 'payments', x: 560, y: 75, calls: ['ledger-db', 'bank-link'], from: 21, peak: 46, owner: 'Payments' },
  { id: 'checkout', x: 400, y: 60, calls: ['payments', 'stock'], from: 24, peak: 31, owner: 'Orders' },
  { id: 'order-queue', x: 400, y: 140, calls: ['payments'], from: 27, peak: 18, owner: 'Orders' },
  { id: 'gateway', x: 230, y: 160, calls: ['checkout', 'catalog', 'accounts', 'order-queue'], from: 30, peak: 12, owner: 'Platform' },
  { id: 'web', x: 70, y: 100, calls: ['gateway'], from: 32, peak: 9, owner: 'Web' },
  { id: 'mobile', x: 70, y: 220, calls: ['gateway'], from: 33, peak: 8, owner: 'Mobile' },
  { id: 'catalog', x: 400, y: 215, calls: ['search', 'stock'], owner: 'Catalog' },
  { id: 'accounts', x: 400, y: 285, calls: ['ledger-db'], owner: 'Platform' },
  { id: 'search', x: 560, y: 220, calls: [], owner: 'Catalog' },
  { id: 'stock', x: 730, y: 160, calls: [], owner: 'Warehouse' },
  { id: 'ledger-db', x: 730, y: 285, calls: [], owner: 'Data' },
  { id: 'bank-link', x: 730, y: 60, calls: [], owner: 'Payments' },
];
const byId = new Map(SERVICES.map((s) => [s.id, s]));
const LENGTH = 60;
const NOW = 44;
const clock = (m: number) => `${String(14 + Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
/** Share of requests failing, in percent. After the rollback the services recover in the order they broke. */
function failing(s: Service, m: number, fixed?: number) {
  const quiet = 0.2 + 0.15 * Math.abs(Math.sin(m * 1.7 + s.x));
  if (s.from === undefined || m < s.from) return quiet;
  const shake = 1 + 0.12 * Math.sin(m * 2.3 + s.y);
  const rise = Math.min(1, (m - s.from + 1) / 4) * s.peak! * shake;
  const heal = fixed === undefined ? 1 : Math.max(0, 1 - Math.max(0, m - fixed - (s.from - 21) / 3) / 4);
  return Math.max(quiet, rise * heal);
}
const level = (pct: number) => (pct >= 10 ? 'down' : pct >= 1 ? 'slow' : 'fine');
const LOOK = {
  fine: { word: 'Healthy', text: 'text-success', Icon: CheckCircleIcon },
  slow: { word: 'Some errors', text: 'text-warning', Icon: AlertIcon },
  down: { word: 'Failing', text: 'text-destructive', Icon: XCircleIcon },
} as const;
const cell = (pct: number) => (pct < 1 ? 'color-mix(in oklab, var(--foreground) 9%, transparent)' : `color-mix(in oklab, var(--destructive) ${Math.round(28 + Math.min(1, pct / 40) * 72)}%, var(--background))`);
/** Everything that calls this service, directly or through another one. */
const callers = (id: string, seen = new Set<string>()): Set<string> => { for (const s of SERVICES) if (s.calls.includes(id) && !seen.has(s.id)) { seen.add(s.id); callers(s.id, seen); } return seen; };
type Entry = { at: number; who: string; text: string; deploy?: boolean };
const LOG: Entry[] = [
  { at: 18, who: 'Release bot', text: 'payments 212 is live', deploy: true },
  { at: 26, who: 'Alerts', text: 'checkout is over 5% errors' },
  { at: 29, who: 'Noor', text: 'I am leading this one. Cards fail at the last step.' },
  { at: 36, who: 'Tomás', text: 'bank-link is fine. The errors start inside payments.' },
];

export default function IncidentRoom() {
  const [log, setLog] = React.useState(LOG);
  const [end, setEnd] = React.useState(NOW); // the latest minute there is data for
  const [cursor, setCursor] = React.useState(NOW);
  const [fixed, setFixed] = React.useState<number>();
  const [picked, setPicked] = React.useState('payments');
  const [draft, setDraft] = React.useState('');
  React.useEffect(() => {
    if (fixed === undefined || end >= LENGTH - 1) return;
    const t = setTimeout(() => { setEnd(end + 1); setCursor((c) => (c === end ? end + 1 : c)); }, 700); // stays live unless you have looked back
    return () => clearTimeout(t);
  }, [fixed, end]);

  const pct = (id: string, m = cursor) => failing(byId.get(id)!, m, fixed);
  const hurt = SERVICES.filter((s) => level(pct(s.id)) !== 'fine');
  const sel = byId.get(picked)!;
  const upstream = callers(picked);
  const look = LOOK[level(pct(picked))];
  const over = fixed !== undefined && SERVICES.every((s) => level(pct(s.id, end)) === 'fine');
  const write = (e: Entry) => setLog((l) => [...l, e]);

  return (
    <div className="overflow-hidden rounded-2xl border bg-background text-left text-foreground">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b px-5 py-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">{over ? 'Card payments work again' : fixed === undefined ? 'Card payments are failing' : 'Card payments are recovering'}</h1>
          <p className="mt-0.5 text-sm text-muted-foreground" aria-live="polite">{hurt.length ? `${hurt.length} of ${SERVICES.length} services have errors` : 'Every service is healthy'} at <span className="tabular-nums">{clock(cursor)}</span></p>
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline" disabled={cursor === end} onClick={() => setCursor(end)}>Back to now</Button>
          <Button size="sm" variant={fixed === undefined ? 'destructive' : 'outline'} disabled={fixed !== undefined} onClick={() => { setFixed(end); setCursor(end); write({ at: end, who: 'You', text: 'payments rolled back to 211', deploy: true }); }}>{fixed === undefined ? 'Roll back payments' : 'Rolled back'}</Button>
        </div>
      </header>

      <div className="grid xl:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="min-w-0 xl:border-e">
          <div role="region" aria-label="Service map" tabIndex={0} className="overflow-x-auto outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/50">
            <div className="relative mx-auto aspect-[8/3.2] min-w-[42rem] max-w-[60rem]">
              <svg aria-hidden viewBox="0 0 800 320" className="absolute inset-0 size-full">
                {SERVICES.flatMap((s) => s.calls.map((c) => {
                  const t = byId.get(c)!;
                  const mid = (s.x + t.x) / 2;
                  const bad = level(pct(s.id)) !== 'fine' && level(pct(c)) !== 'fine';
                  const lit = (c === picked || upstream.has(c)) && upstream.has(s.id);
                  return <path key={s.id + c} d={`M${s.x} ${s.y}C${mid} ${s.y} ${mid} ${t.y} ${t.x} ${t.y}`} fill="none" strokeWidth={lit ? 2.5 : 1.5} className={cn('transition-[stroke] duration-(--dur-base) motion-reduce:transition-none', bad ? 'stroke-destructive' : lit ? 'stroke-foreground' : 'stroke-muted-foreground/35')} />;
                }))}
              </svg>
              {SERVICES.map((s) => {
                const l = level(pct(s.id));
                const { Icon, text, word } = LOOK[l];
                return (
                  <button
                    key={s.id} type="button" aria-pressed={picked === s.id} aria-label={`${s.id}, ${word}, ${pct(s.id).toFixed(1)} percent failing`} onClick={() => setPicked(s.id)}
                    style={{ left: `${s.x / 8}%`, top: `${s.y / 3.2}%` }}
                    className={cn('absolute flex h-9 -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 whitespace-nowrap rounded-md border bg-card px-2.5 font-mono text-xs outline-none transition-[border-color,background-color] duration-(--dur-base) hover:border-foreground/50 focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none', l === 'down' && 'border-destructive bg-[color-mix(in_oklab,var(--destructive)_10%,var(--card))]', picked === s.id && 'ring-2 ring-foreground ring-offset-2 ring-offset-background')}
                  >
                    <Icon className={cn('size-3.5', text)} />{s.id}
                  </button>
                );
              })}
            </div>
          </div>

          <section aria-labelledby="ir-strips" className="border-t px-5 py-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2"><h2 id="ir-strips" className="text-sm font-semibold">Failing requests, first to break at the top</h2><p className="text-xs text-muted-foreground">Drag along the strips to go back in time. A dashed line is a release.</p></div>
            <div className="relative mt-3 grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-3 sm:grid-cols-[6.5rem_minmax(0,1fr)]">
              <div className="grid auto-rows-[1.5rem] content-start">
                {SERVICES.map((s) => <button key={s.id} type="button" onClick={() => setPicked(s.id)} aria-label={`Show ${s.id}`} className={cn('truncate rounded-sm text-left font-mono text-xs outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring', picked === s.id ? 'font-semibold' : 'text-muted-foreground')}>{s.id}</button>)}
              </div>
              <div className="relative rounded-sm has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-background">
                <div aria-hidden className="grid auto-rows-[1.5rem]">
                  {SERVICES.map((s) => <div key={s.id} className="flex gap-px py-0.5">{Array.from({ length: LENGTH }, (_, m) => <span key={m} className="flex-1 first:rounded-s-sm last:rounded-e-sm" style={m <= end ? { background: cell(pct(s.id, m)) } : undefined} />)}</div>)}
                </div>
                {log.filter((e) => e.deploy).map((e) => <span key={e.at + e.text} aria-hidden className="absolute -bottom-1 top-0 border-s border-dashed border-foreground/70" style={{ insetInlineStart: `${((e.at + 0.5) / LENGTH) * 100}%` }} />)}
                <span aria-hidden className="pointer-events-none absolute -inset-y-1 w-0.5 -translate-x-1/2 rounded-full bg-foreground rtl:translate-x-1/2" style={{ insetInlineStart: `${((cursor + 0.5) / LENGTH) * 100}%` }} />
                <input type="range" min={0} max={LENGTH - 1} value={cursor} onChange={(e) => setCursor(Math.min(end, +e.target.value))} aria-label="Time" aria-valuetext={clock(cursor)} className="absolute inset-0 size-full cursor-ew-resize opacity-0" />
              </div>
              <div aria-hidden className="col-start-2 mt-2 flex justify-between text-[11px] tabular-nums text-muted-foreground">{[0, 15, 30, 45, 60].map((m) => <span key={m}>{clock(m)}</span>)}</div>
            </div>
          </section>
        </div>

        <aside className="flex flex-col divide-y border-t xl:border-t-0">
          <section aria-labelledby="ir-service" className="p-5">
            <h2 id="ir-service" className="font-mono text-sm font-semibold">{sel.id}</h2>
            <p className="mt-2 text-4xl font-semibold tracking-tight tabular-nums">{pct(picked) < 1 ? '<1' : Math.round(pct(picked))}%</p>
            <p className="mt-1 flex items-center gap-1.5 text-[13px] font-medium"><look.Icon className={cn('size-4', look.text)} />{look.word}</p>
            <p className="mt-3 text-[13px] text-muted-foreground">{sel.owner} team. {sel.from !== undefined && cursor >= sel.from ? `${look === LOOK.fine ? 'It had errors, which' : 'Errors'} began at ${clock(sel.from)}${sel.id === 'payments' ? ', three minutes after release 212.' : '.'}` : 'No errors so far.'}</p>
            <p className="mt-2 text-[13px]">{upstream.size ? <>If it fails, so can <span className="font-mono text-xs">{[...upstream].join(', ')}</span>.</> : 'Nothing else depends on it.'}</p>
          </section>
          <section aria-labelledby="ir-log" className="flex min-h-72 flex-1 flex-col p-5">
            <h2 id="ir-log" className="text-sm font-semibold">Log</h2>
            <ol className="mt-3 flex-1">
              {log.map((e, k) => (
                <li key={k}>
                  <button type="button" onClick={() => setCursor(e.at)} className={cn('grid w-full grid-cols-[2.75rem_minmax(0,1fr)] rounded-md px-1.5 py-1.5 text-left text-[13px] outline-none transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring/50', e.at > cursor && 'text-muted-foreground')}>
                    <span className="tabular-nums text-muted-foreground">{clock(e.at)}</span><span><b className="font-medium">{e.who}</b> {e.text}{e.at > cursor && <span className="sr-only">, later than the time shown</span>}</span>
                  </button>
                </li>
              ))}
            </ol>
            <form className="mt-3 flex gap-2" onSubmit={(e) => { e.preventDefault(); if (!draft.trim()) return; write({ at: end, who: 'You', text: draft.trim() }); setDraft(''); }}>
              <Input value={draft} onChange={(e) => setDraft(e.target.value)} aria-label="Write in the log" placeholder="Write an update" /><Button type="submit" variant="outline" disabled={!draft.trim()}>Post</Button>
            </form>
          </section>
        </aside>
      </div>
    </div>
  );
}

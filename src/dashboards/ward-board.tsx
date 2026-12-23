'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// A hospital ward as its floor plan. Pick someone who is waiting and the beds that suit them light up; the strip below says if there will be room tonight.
type Kind = 'open' | 'side' | 'watch';
type Patient = { name: string; age: number; score: number; days: number; reason: string; needs: Kind; leaves?: number };
type Bed = { id: string; kind: Kind; patient?: Patient; cleaning?: boolean };
type Waiting = Patient & { from: string; since: number };
const KIND: Record<Kind, { bed: string; need: string }> = {
  open: { bed: 'bay bed', need: 'Any bay bed' },
  side: { bed: 'side room', need: 'Side room, infection risk' },
  watch: { bed: 'monitored bed', need: 'Heart monitor' },
};
const HOUR = 14; // the plan is seen at 14:00
const p = (name: string, age: number, score: number, days: number, reason: string, needs: Kind = 'open', leaves?: number): Patient => ({ name, age, score, days, reason, needs, leaves });
const BEDS: Bed[] = [
  { id: 'A1', kind: 'open', patient: p('Asha Verma', 67, 2, 4, 'Hip repair', 'open', 16) },
  { id: 'A2', kind: 'open', patient: p('Joel Mathew', 54, 1, 2, 'Gallbladder') },
  { id: 'A3', kind: 'open' },
  { id: 'A4', kind: 'open', patient: p('Farah Ali', 71, 4, 6, 'Pneumonia') },
  { id: 'B1', kind: 'open', patient: p('Ravi Menon', 48, 0, 3, 'Knee surgery', 'open', 15) },
  { id: 'B2', kind: 'open', patient: p('Lata Joshi', 80, 3, 9, 'Fall, wrist') },
  { id: 'B3', kind: 'open', cleaning: true },
  { id: 'B4', kind: 'open', patient: p('Sam D’Costa', 39, 1, 1, 'Appendix') },
  { id: 'C1', kind: 'open', patient: p('Neel Gupta', 62, 2, 5, 'Diabetes care', 'open', 18) },
  { id: 'C2', kind: 'open', patient: p('Maya Pinto', 45, 1, 2, 'Migraine') },
  { id: 'C3', kind: 'open', patient: p('Harish Kamath', 77, 6, 3, 'Kidney infection') },
  { id: 'C4', kind: 'open', patient: p('Zoya Khan', 29, 0, 1, 'Asthma') },
  { id: 'S1', kind: 'side', patient: p('Peter Lobo', 58, 3, 7, 'Tuberculosis', 'side') },
  { id: 'S2', kind: 'side' },
  { id: 'S3', kind: 'side', patient: p('Gita Shah', 66, 2, 4, 'Stomach infection', 'side', 17) },
  { id: 'H1', kind: 'watch', patient: p('Omkar Patil', 73, 7, 2, 'Heart failure', 'watch') },
  { id: 'H2', kind: 'watch', patient: p('Tina George', 60, 3, 4, 'Chest pain', 'watch', 17) },
];
const QUEUE: Waiting[] = [
  { ...p('Kiran Bhat', 52, 5, 0, 'Fast heartbeat', 'watch'), from: 'Emergency', since: 95 },
  { ...p('Arjun Nair', 34, 2, 0, 'High fever, rash', 'side'), from: 'Emergency', since: 60 },
  { ...p('Rosa Fernandes', 69, 1, 0, 'After hernia surgery'), from: 'Theatre 2', since: 25 },
  { ...p('Dilip Kulkarni', 74, 2, 0, 'Dizzy spells'), from: 'Clinic', since: 10 },
];
const ROOMS: { name: string; beds: string[]; area: string; door: 'top' | 'bottom' }[] = [
  { name: 'Bay A', beds: ['A1', 'A2', 'A3', 'A4'], area: 'a', door: 'bottom' },
  { name: 'Side rooms', beds: ['S1', 'S2', 'S3'], area: 's', door: 'bottom' },
  { name: 'Bay B', beds: ['B1', 'B2', 'B3', 'B4'], area: 'b', door: 'top' },
  { name: 'Bay C', beds: ['C1', 'C2', 'C3', 'C4'], area: 'c', door: 'top' },
  { name: 'Monitored', beds: ['H1', 'H2'], area: 'h', door: 'top' },
];
const risk = (score: number) => (score >= 5 ? { word: 'Call doctor', tone: 'bg-destructive' } : score >= 3 ? { word: 'Watch closely', tone: 'bg-warning' } : { word: 'Stable', tone: 'bg-success' });
const clock = (h: number) => `${h}:00`;

export default function WardBoard() {
  const [beds, setBeds] = React.useState(BEDS);
  const [queue, setQueue] = React.useState(QUEUE);
  const [who, setWho] = React.useState<string>();
  const [open, setOpen] = React.useState<string>();
  const [said, setSaid] = React.useState('');
  const next = queue.find((q) => q.name === who);
  const bed = beds.find((b) => b.id === open);
  const isFree = (b: Bed) => !b.patient && !b.cleaning;
  const fits = (b: Bed) => !!next && isFree(b) && b.kind === next.needs;
  const patch = (id: string, change: Partial<Bed>) => setBeds((all) => all.map((b) => (b.id === id ? { ...b, ...change } : b)));

  const tap = (b: Bed) => {
    if (next && fits(b)) {
      const { from: _f, since: _s, ...patient } = next;
      patch(b.id, { patient });
      setQueue((q) => q.filter((x) => x.name !== next.name));
      setSaid(`${next.name} goes to ${b.id}.`);
      setWho(undefined);
      setOpen(b.id);
    } else if (!next) { setOpen(open === b.id ? undefined : b.id); setSaid(''); }
  };

  // what to say when nobody can be placed: the soonest bed of the right kind
  const soonest = next && beds.filter((b) => b.kind === next.needs && (b.cleaning || b.patient?.leaves)).sort((a, b) => (a.patient?.leaves ?? 0) - (b.patient?.leaves ?? 0))[0];
  const suits = beds.filter(fits);
  const advice = !next ? said || (queue.length ? 'Pick someone who is waiting to see which beds suit them.' : 'Nobody is waiting for a bed.')
    : suits.length ? `${suits.map((b) => b.id).join(' and ')} ${suits.length > 1 ? 'suit' : 'suits'} ${next.name}. Pick a bed on the plan.`
    : soonest ? `No ${KIND[next.needs].bed} is free. ${soonest.id} is next, ${soonest.cleaning ? 'once it is cleaned' : `when ${soonest.patient!.name} leaves at ${clock(soonest.patient!.leaves!)}`}.`
    : `No ${KIND[next.needs].bed} will be free today.`;

  const kinds = Object.keys(KIND) as Kind[];
  const hours = Array.from({ length: 6 }, (_, k) => HOUR + k);
  const room = (kind: Kind, h: number) => beds.filter((b) => b.kind === kind && (!b.patient || (b.patient.leaves ?? 99) <= h)).length - queue.filter((q) => q.needs === kind).length;

  const drawBed = (id: string) => {
    const b = beds.find((x) => x.id === id)!;
    const ok = fits(b);
    const r = b.patient && risk(b.patient.score);
    return (
      <button
        key={id} type="button" onClick={() => tap(b)} disabled={!!next && !ok} aria-pressed={open === id && !next}
        aria-label={`Bed ${id}, ${b.patient ? `${b.patient.name}, ${r!.word.toLowerCase()}${b.patient.leaves ? `, leaves at ${clock(b.patient.leaves)}` : ''}` : b.cleaning ? 'being cleaned' : 'free'}${ok ? `, place ${next!.name} here` : ''}`}
        className={cn(
          'relative flex h-28 min-w-0 flex-col rounded-lg border bg-card p-1.5 pt-6 text-left text-xs outline-none transition-[opacity,background-color,border-color] duration-(--dur-base) hover:border-foreground/50 focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none',
          !b.patient && 'border-dashed border-muted-foreground/50 bg-transparent',
          next && !ok && 'opacity-45 hover:border-border',
          ok && 'border-solid border-primary bg-accent ring-2 ring-primary hover:border-primary',
          open === id && !next && 'border-foreground ring-2 ring-foreground hover:border-foreground',
        )}
      >
        {/* the pillow */}
        <span aria-hidden className={cn('absolute inset-x-1.5 top-1.5 h-3 rounded-sm border', b.patient ? 'bg-secondary' : 'border-dashed border-muted-foreground/40')} />
        <span className="flex items-center justify-between gap-1"><span className="font-semibold">{id}</span>{r && <span className="flex items-center gap-1 tabular-nums"><span aria-hidden className={cn('size-2 rounded-full', r.tone)} />{b.patient!.score}</span>}</span>
        {b.patient ? <><span className="mt-1 line-clamp-2 leading-tight">{b.patient.name}</span><span className="mt-auto truncate text-[11px] tracking-tight text-muted-foreground">{b.patient.leaves ? `Out ${clock(b.patient.leaves)}` : `Day ${b.patient.days}`}</span></>
          : <span className={cn('mt-auto', ok ? 'font-semibold text-accent-foreground' : 'text-muted-foreground')}>{ok ? 'Place here' : b.cleaning ? 'Cleaning' : 'Free'}</span>}
      </button>
    );
  };

  return (
    <div className="overflow-hidden rounded-2xl border bg-background text-left text-foreground">
      <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-b px-5 py-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Ward 4, {beds.filter((b) => b.patient).length} of {beds.length} beds taken</h1>
          <p className="mt-0.5 min-h-5 text-sm text-muted-foreground" aria-live="polite">{advice}</p>
        </div>
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground" aria-label="Warning score">
          {[[0, '0 to 2'], [3, '3 to 4'], [5, '5 and up']].map(([s, label]) => { const r = risk(s as number); return <li key={label} className="flex items-center gap-1.5"><span aria-hidden className={cn('size-2 rounded-full', r.tone)} />{label}, {r.word.toLowerCase()}</li>; })}
        </ul>
      </header>

      <div className="grid xl:grid-cols-[17rem_minmax(0,1fr)]">
        <aside className="border-b p-5 xl:border-b-0 xl:border-e">
          <h2 className="text-sm font-semibold">Waiting for a bed</h2>
          <ul className="mt-2 grid gap-1 sm:grid-cols-2 xl:grid-cols-1">
            {queue.map((q) => (
              <li key={q.name}>
                <button type="button" aria-pressed={who === q.name} onClick={() => { setWho(who === q.name ? undefined : q.name); setOpen(undefined); setSaid(''); }} className={cn('-mx-2 block w-[calc(100%+1rem)] rounded-md px-2 py-2 text-left text-[13px] outline-none transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring/50', who === q.name && 'bg-accent hover:bg-accent')}>
                  <span className="flex justify-between gap-2"><b className="font-medium">{q.name}, {q.age}</b><span className="shrink-0 tabular-nums text-muted-foreground">{q.since} min</span></span>
                  <span className="block text-muted-foreground">{q.reason}, from {q.from}</span>
                  <span className="block">{KIND[q.needs].need}</span>
                </button>
              </li>
            ))}
            {!queue.length && <li className="text-[13px] text-muted-foreground">Everyone has a bed.</li>}
          </ul>
          {bed && (
            <section aria-label={`Bed ${bed.id}`} className="mt-5 border-t pt-4 text-[13px]">
              <h2 className="text-sm font-semibold">{bed.id}, {bed.patient?.name ?? (bed.cleaning ? 'being cleaned' : 'free')}</h2>
              {bed.patient ? (
                <>
                  <p className="mt-1 text-muted-foreground">{bed.patient.reason}, age {bed.patient.age}. {bed.patient.days ? `Day ${bed.patient.days}.` : 'Came in today.'}</p>
                  <p className="mt-1 flex items-center gap-1.5"><span aria-hidden className={cn('size-2 rounded-full', risk(bed.patient.score).tone)} />Score {bed.patient.score}, {risk(bed.patient.score).word.toLowerCase()}</p>
                  <Button size="sm" variant="outline" className="mt-3" disabled={bed.patient.score >= 5} onClick={() => { setSaid(`${bed.patient!.name} has left. ${bed.id} needs cleaning.`); patch(bed.id, { patient: undefined, cleaning: true }); }}>Patient has left</Button>
                  {bed.patient.score >= 5 && <p className="mt-2 text-xs text-muted-foreground">Too unwell to leave.</p>}
                </>
              ) : bed.cleaning ? <Button size="sm" className="mt-3" onClick={() => { patch(bed.id, { cleaning: false }); setSaid(`${bed.id} is ready.`); }}>Bed is clean</Button> : <p className="mt-1 text-muted-foreground">Ready for the next patient.</p>}
            </section>
          )}
        </aside>

        <div className="min-w-0 bg-muted">
          <div role="region" aria-label="Floor plan" tabIndex={0} className="overflow-x-auto p-5 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/50">
            {/* walls are 3px lines with a gap where the door is; the corridor is the space between the two rows */}
            <div className="grid min-w-[52rem] grid-cols-10 gap-y-14 [grid-template-areas:'a_a_a_a_n_n_n_s_s_s'_'b_b_b_b_c_c_c_c_h_h']">
              {ROOMS.map((room) => (
                <section key={room.name} aria-label={room.name} style={{ gridArea: room.area }} className="relative -me-[3px] border-[3px] border-foreground/75 bg-background p-2.5">
                  <span aria-hidden className={cn('absolute left-1/2 h-[3px] w-12 -translate-x-1/2 bg-muted', room.door === 'top' ? '-top-[3px]' : '-bottom-[3px]')} />
                  <h3 className="mb-2 text-xs font-medium text-muted-foreground">{room.name}</h3>
                  <div className="grid auto-cols-fr grid-flow-col gap-1.5">{room.beds.map(drawBed)}</div>
                </section>
              ))}
              <div style={{ gridArea: 'n' }} className="grid place-content-center text-center text-xs text-muted-foreground"><span aria-hidden className="mx-auto mb-2 block h-10 w-40 rounded-b-full border-[3px] border-t-0 border-foreground/75 bg-background" />Nurses’ desk</div>
            </div>
          </div>

          <section aria-labelledby="wb-tonight" className="border-t bg-background p-5">
            <h2 id="wb-tonight" className="text-sm font-semibold">Will there be room?</h2>
            <p className="text-xs text-muted-foreground">Beds left over at each hour, once people leave and everyone waiting is placed</p>
            <div role="region" aria-label="Beds left over by hour" tabIndex={0} className="mt-3 overflow-x-auto outline-none focus-visible:ring-2 focus-visible:ring-ring/50">
              <table className="w-full min-w-[30rem] text-[13px]">
                <thead><tr className="text-xs text-muted-foreground"><th className="pb-1.5 text-start font-normal"><span className="sr-only">Kind of bed</span></th>{hours.map((h) => <th key={h} className="pb-1.5 text-center font-normal tabular-nums">{h === HOUR ? 'Now' : clock(h)}</th>)}</tr></thead>
                <tbody>
                  {kinds.map((k) => (
                    <tr key={k} className="border-t">
                      <th scope="row" className="whitespace-nowrap py-2 pe-4 text-start font-medium first-letter:uppercase">{KIND[k].bed}s</th>
                      {hours.map((h) => { const n = room(k, h); return <td key={h} className="p-0.5"><span className={cn('block rounded-md py-1.5 text-center tabular-nums', n < 0 ? 'bg-destructive/20 font-semibold' : n === 0 ? 'text-muted-foreground' : 'bg-success/12')}>{n < 0 ? `${-n} short` : n === 0 ? 'Full' : n}</span></td>; })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

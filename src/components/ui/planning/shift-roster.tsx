'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { TriangleAlertIcon } from '@/components/ui/icons';

export interface RosterPerson { id: string; name: string; role?: string; /** Contract hours a week. Over this is flagged. */ maxHours?: number; /** Days (as given in `days`) they cannot work. */ off?: string[] }
export interface RosterShift {
  id: string;
  name: string;
  /** Hours from midnight. A night shift ends past 24, such as 22 to 30. */
  start: number;
  end: number;
  /** How many people each day needs. */
  need: number;
}
/** `${personId}:${day}` to a shift id. */
export type Roster = Record<string, string>;

const TONE = ['bg-warning/20', 'bg-primary/20', 'bg-foreground text-background'];
const time = (h: number) => `${String(Math.floor(h) % 24).padStart(2, '0')}:${String(Math.round((h % 1) * 60)).padStart(2, '0')}`;

/** Everything wrong with one person's week, by day: too little rest between shifts, or a shift on a day off. */
export function rosterProblems(person: RosterPerson, days: string[], shifts: RosterShift[], roster: Roster, minRest = 11): Record<string, string> {
  const out: Record<string, string> = {};
  days.forEach((day, i) => {
    const s = shifts.find((x) => x.id === roster[`${person.id}:${day}`]);
    if (!s) return;
    if (person.off?.includes(day)) { out[day] = 'On leave this day'; return; }
    const prev = i ? shifts.find((x) => x.id === roster[`${person.id}:${days[i - 1]}`]) : undefined;
    const rest = prev ? 24 - prev.end + s.start : Infinity;
    if (rest < minRest) out[day] = `Only ${rest} hours of rest after ${prev!.name.toLowerCase()}`;
  });
  return out;
}

/**
 * A week of shifts, people down and days across. Pick a shift, then click or drag over the days; on a keyboard, move with the arrows and press the shift's number.
 * It checks rest time, leave and contract hours as you go, and the rows below say where a day is still short.
 */
export function ShiftRoster({ people, days, shifts, value, onValueChange, minRest = 11, label = 'Shifts', className }: {
  people: RosterPerson[];
  days: string[];
  shifts: RosterShift[];
  value: Roster;
  onValueChange: (next: Roster) => void;
  /** Hours someone must have between two shifts. */
  minRest?: number;
  label?: string;
  className?: string;
}) {
  const [brush, setBrush] = React.useState<string>(shifts[0]!.id); // '' clears
  const [at, setAt] = React.useState<[number, number]>([0, 0]);
  const root = React.useRef<HTMLDivElement>(null);
  const painting = React.useRef<string | null>(null);
  // a fast drag crosses several days before the parent re-renders, so build on the latest roster, not the prop
  const latest = React.useRef(value);
  latest.current = value;
  React.useEffect(() => {
    const stop = () => (painting.current = null);
    window.addEventListener('pointerup', stop);
    window.addEventListener('pointercancel', stop);
    return () => { window.removeEventListener('pointerup', stop); window.removeEventListener('pointercancel', stop); };
  }, []);

  const put = (key: string, shift: string) => {
    if ((latest.current[key] ?? '') === shift) return;
    const { [key]: _, ...rest } = latest.current;
    latest.current = shift ? { ...rest, [key]: shift } : rest;
    onValueChange(latest.current);
  };
  const go = (r: number, c: number) => {
    const next: [number, number] = [Math.max(0, Math.min(people.length - 1, r)), Math.max(0, Math.min(days.length - 1, c))];
    setAt(next);
    root.current?.querySelector<HTMLElement>(`[data-day="${next[0]}:${next[1]}"]`)?.focus();
  };
  const hours = (p: RosterPerson) => days.reduce((n, d) => { const s = shifts.find((x) => x.id === value[`${p.id}:${d}`]); return n + (s ? s.end - s.start : 0); }, 0);
  const problems = people.map((p) => rosterProblems(p, days, shifts, value, minRest));
  const cols = { gridTemplateColumns: `minmax(8rem,1.4fr) repeat(${days.length}, minmax(3.5rem,1fr)) 4.5rem` };
  const issues = problems.flatMap((x, i) => Object.entries(x).map(([day, text]) => ({ who: people[i]!.name, day, text })));
  const cell = 'border-b px-2 py-1.5';

  return (
    <div className={cn('grid min-w-0 gap-3', className)}>
      <div role="group" aria-label="Shift to place" className="flex flex-wrap gap-1.5">
        {[...shifts, undefined].map((s, i) => (
          <button key={s?.id ?? 'off'} type="button" aria-pressed={brush === (s?.id ?? '')} onClick={() => setBrush(s?.id ?? '')} className="flex h-9 items-center gap-2 rounded-md border px-3 text-[13px] outline-none transition-colors duration-(--dur-fast) hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring aria-pressed:border-primary aria-pressed:bg-accent">
            <span aria-hidden className={cn('grid size-5 place-items-center rounded text-[11px] font-semibold', s ? TONE[i % TONE.length] : 'border')}>{s ? s.name[0] : ''}</span>
            <span className="font-medium">{s?.name ?? 'Clear'}</span>
            {s && <span className="tabular-nums text-muted-foreground">{time(s.start)} to {time(s.end)}</span>}
          </button>
        ))}
      </div>
      <div className="overflow-x-auto rounded-lg border">
        <div ref={root} role="grid" aria-label={label} className="min-w-[44rem] select-none text-[13px]">
          <div role="row" className="grid bg-muted text-xs font-medium text-muted-foreground" style={cols}>
            <span role="columnheader" className={cn(cell, 'sticky start-0 z-20 bg-muted')}>Person</span>
            {days.map((d) => <span key={d} role="columnheader" className={cn(cell, 'text-center')}>{d}</span>)}
            <span role="columnheader" className={cn(cell, 'text-end')}>Hours</span>
          </div>
          {people.map((p, r) => {
            const h = hours(p);
            const over = p.maxHours !== undefined && h > p.maxHours;
            return (
              <div key={p.id} role="row" className="grid" style={cols}>
                <span role="rowheader" className={cn(cell, 'sticky start-0 z-20 min-w-0 bg-background')}><span className="block truncate font-medium leading-tight">{p.name}</span>{p.role && <span className="block truncate text-xs text-muted-foreground">{p.role}</span>}</span>
                {days.map((d, c) => {
                  const key = `${p.id}:${d}`;
                  const i = shifts.findIndex((x) => x.id === value[key]);
                  const s = shifts[i];
                  const wrong = problems[r]![d];
                  const leave = p.off?.includes(d);
                  return (
                    <span
                      key={d} role="gridcell" data-day={`${r}:${c}`} tabIndex={at[0] === r && at[1] === c ? 0 : -1} title={wrong}
                      aria-label={`${p.name}, ${d}: ${s?.name ?? (leave ? 'on leave' : 'free')}${wrong ? `. ${wrong}` : ''}`}
                      onPointerDown={(e) => { if (e.button) return; setAt([r, c]); const next = brush && value[key] === brush ? '' : brush; painting.current = next; if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId); put(key, next); }}
                      onPointerEnter={(e) => { if (painting.current !== null && e.buttons) put(key, painting.current); }}
                      onKeyDown={(e) => {
                        const move = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
                        if (move) { e.preventDefault(); go(r + move[0]!, c + move[1]!); }
                        else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); put(key, value[key] === brush ? '' : brush); }
                        else if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); put(key, ''); }
                        else if (shifts[Number(e.key) - 1]) { e.preventDefault(); put(key, shifts[Number(e.key) - 1]!.id); }
                      }}
                      className="relative cursor-pointer border-b border-s p-1 outline-none hover:bg-secondary focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                    >
                      {s ? (
                        <span className={cn('flex h-full min-h-8 items-center justify-center gap-1 rounded text-xs font-medium', TONE[i % TONE.length], wrong && 'ring-2 ring-destructive')}>{wrong && <TriangleAlertIcon className="size-3.5" />}{s.name}</span>
                      ) : (
                        <span className="flex h-full min-h-8 items-center justify-center rounded text-xs text-muted-foreground">{leave ? 'Leave' : ''}</span>
                      )}
                    </span>
                  );
                })}
                <span role="gridcell" className={cn(cell, 'self-stretch border-s text-end tabular-nums', over && 'text-destructive')}><span className="font-medium">{h}</span>{p.maxHours !== undefined && <span className={cn('block text-xs', !over && 'text-muted-foreground')}>{over ? `${h - p.maxHours} over` : `of ${p.maxHours}`}</span>}</span>
              </div>
            );
          })}
          {shifts.map((s, i) => (
            <div key={s.id} role="row" className="grid text-xs last:[&>*]:border-b-0" style={cols}>
              <span role="rowheader" className={cn(cell, 'sticky start-0 z-20 flex items-center gap-2 bg-background text-muted-foreground')}><span aria-hidden className={cn('size-2.5 rounded-[3px]', TONE[i % TONE.length])} />{s.name}, needs {s.need}</span>
              {days.map((d) => {
                const n = people.filter((p) => value[`${p.id}:${d}`] === s.id).length;
                return <span key={d} role="gridcell" className={cn(cell, 'border-s text-center tabular-nums', n < s.need ? 'font-medium text-destructive' : 'text-muted-foreground')}>{n < s.need ? `${s.need - n} short` : n}</span>;
              })}
              <span role="gridcell" className={cn(cell, 'border-s')} />
            </div>
          ))}
        </div>
      </div>
      <ul aria-live="polite" aria-label="Problems" className="grid gap-1 text-[13px]">
        {issues.map((x) => <li key={x.who + x.day} className="flex items-start gap-2"><TriangleAlertIcon className="mt-0.5 size-3.5 shrink-0 text-destructive" /><span><span className="font-medium">{x.who}, {x.day}.</span> <span className="text-muted-foreground">{x.text}.</span></span></li>)}
      </ul>
    </div>
  );
}

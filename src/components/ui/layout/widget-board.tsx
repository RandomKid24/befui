'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { CheckIcon, GripHorizontalIcon, PlusIcon, XIcon } from '@/components/ui/icons';
import { useDragLift, useFlip } from '@/components/ui/motion-hooks';
import { cn } from '@/lib/utils';

export interface BoardWidget {
  id: string;
  title: string;
  /** One line in the tray that says what it shows. */
  about?: string;
  /** Size to start with: `w` in twelfths of the board, `h` in rows of 4.5rem. */
  w: number;
  h: number;
  minW?: number;
  minH?: number;
  /**
   * The widget itself. It gets the whole cell, so give it `h-full`, and let long lists scroll inside it. Its cell is a container
   * named `widget`, so `@md/widget:` follows its width.
   */
  body: React.ReactNode;
}
/** What to save: the widgets on the board, in order, with their sizes. */
export interface WidgetPlace { id: string; w: number; h: number }

const COLS = 12, ROW = 72; // one row and its gap, in pixels
/** The same width on a medium board of six columns, chosen so rows that were full stay full: 4+4+4, 8+4, 7+5, 6+6. */
const MID = [2, 2, 2, 3, 2, 3, 3, 3, 4, 6, 6, 6, 6];
const between = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));
const round = 'absolute z-10 grid size-7 place-items-center rounded-full border bg-popover text-foreground shadow-md outline-none transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring';

/**
 * A dashboard people arrange themselves. While `editing`, cards are dragged to a new place, pulled larger by the corner or removed,
 * and a tray at the bottom shows the widgets that are not on the board yet, each one live and small. Everything works with the arrow keys too.
 * Controlled: `value` is the layout, `onChange` gets the new one to save. A widget your code no longer has is skipped.
 */
export function WidgetBoard({ widgets, value, onChange, editing = false, onEditingChange, className }: {
  widgets: readonly BoardWidget[];
  value: readonly WidgetPlace[];
  onChange: (next: WidgetPlace[]) => void;
  editing?: boolean;
  /** Called by Done, and by the button on an empty board. */
  onEditingChange?: (editing: boolean) => void;
  className?: string;
}) {
  const root = React.useRef<HTMLDivElement>(null), tray = React.useRef<HTMLDivElement>(null);
  const flip = useFlip(root), at = React.useRef({ x: 0, y: 0 }), turned = React.useRef({ x: -99, y: -99 });
  const [sizing, setSizing] = React.useState<WidgetPlace>();
  const [say, setSay] = React.useState('');
  const [refocus, setRefocus] = React.useState<string>();
  const known = React.useMemo(() => new Map(widgets.map((w) => [w.id, w])), [widgets]);
  const placed = value.filter((p) => known.has(p.id)), spare = widgets.filter((w) => !placed.some((p) => p.id === w.id));
  const name = (id: string) => known.get(id)?.title ?? id;
  const sized = (id: string, w: number, h: number): WidgetPlace => ({ id, w: between(w, known.get(id)?.minW ?? 2, COLS), h: between(h, known.get(id)?.minH ?? 2, 14) });

  const { drag, start } = useDragLift<number>({
    // where a drop here would land, counted among the other cards; the board already shows it there
    locate: (x, y): number | null => {
      at.current = { x, y };
      const over = (el: HTMLElement | null, edge = 0) => { const r = el?.getBoundingClientRect(); return !!r && x > r.left - edge && x < r.right + edge && y > r.top - edge && y < r.bottom + edge; };
      if (!drag || over(tray.current) || !over(root.current, 48)) return null;
      const r = root.current!.getBoundingClientRect(), cells = [...root.current!.querySelectorAll<HTMLElement>('[data-cell]')];
      const now = shown.findIndex((p) => p.id === moving), stay = drag.slot ?? (now >= 0 ? now : null);
      // layout offsets, because a card that is still sliding is not where it will be
      const hit = cells.find((c) => x - r.left >= c.offsetLeft && x - r.left <= c.offsetLeft + c.offsetWidth && y - r.top >= c.offsetTop && y - r.top <= c.offsetTop + c.offsetHeight);
      if (hit?.dataset.cell === moving) return stay;
      if (!hit) return stay ?? rest.length;
      if (Math.hypot(x - turned.current.x, y - turned.current.y) < 14) return stay; // the cards moved, the hand did not
      turned.current = { x, y };
      const k = rest.findIndex((p) => p.id === hit.dataset.cell), late = x - r.left > hit.offsetLeft + hit.offsetWidth / 2;
      return now < 0 ? k + (late ? 1 : 0) : now <= k ? k + 1 : k;
    },
    drop: (key, slot, releasedAt) => {
      const id = key.replace(/^\+/, '');
      flip.from(id, releasedAt);
      place(id, slot);
    },
  });
  const moving = drag?.id.replace(/^\+/, ''), rest = placed.filter((p) => p.id !== moving);
  const held = moving ? (placed.find((p) => p.id === moving) ?? sized(moving, known.get(moving)!.w, known.get(moving)!.h)) : undefined;
  const shown = held && drag!.slot !== null ? [...rest.slice(0, drag!.slot), held, ...rest.slice(drag!.slot)] : placed;

  function place(id: string, slot: number) {
    const others = placed.filter((p) => p.id !== id), was = placed.find((p) => p.id === id), w = known.get(id)!;
    const next = [...others.slice(0, slot), was ?? sized(id, w.w, w.h), ...others.slice(slot)];
    if (was && next.every((p, i) => p === placed[i])) return;
    onChange(next);
    setSay(`${name(id)} is number ${slot + 1} of ${next.length}`);
  }
  const resize = (p: WidgetPlace, w: number, h: number) => {
    const next = sized(p.id, w, h);
    if (next.w === p.w && next.h === p.h) return;
    onChange(placed.map((q) => (q.id === p.id ? next : q)));
    setSay(`${name(p.id)} is ${next.w} of ${COLS} wide and ${next.h} rows high`);
  };
  const add = (w: BoardWidget) => { place(w.id, placed.length); setRefocus(w.id); };
  const remove = (id: string) => { onChange(placed.filter((p) => p.id !== id)); setSay(`${name(id)} is off the board`); };

  React.useEffect(() => {
    if (!refocus) return;
    const el = root.current?.querySelector<HTMLElement>(`[data-move="${CSS.escape(refocus)}"]`);
    el?.focus(); el?.closest('[data-cell]')?.scrollIntoView?.({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    setRefocus(undefined);
  }, [refocus]);

  // hold a card near the edge for a moment and the page scrolls
  const dragging = !!drag;
  React.useEffect(() => {
    if (!dragging) return;
    let box = root.current?.parentElement ?? null, wait = 0, frame = 0;
    while (box && !(box.scrollHeight > box.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(box).overflowY))) box = box.parentElement;
    const step = () => {
      const top = Math.max(0, box?.getBoundingClientRect().top ?? 0), bottom = tray.current?.getBoundingClientRect().top ?? window.innerHeight, { y } = at.current;
      const by = y < top + 56 ? -9 : y > bottom - 40 && y < bottom + 8 ? 9 : 0;
      wait = by ? wait + 1 : 0;
      if (wait > 15) (box ?? document.scrollingElement)?.scrollBy(0, by);
      frame = requestAnimationFrame(step);
    };
    at.current = { x: 0, y: window.innerHeight / 2 };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [dragging]);

  const pull = (p: WidgetPlace) => (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button > 0) return;
    const grid = root.current!, cell = e.currentTarget.closest<HTMLElement>('[data-cell]')!, from = { x: e.clientX, y: e.clientY }, box = { w: cell.offsetWidth, h: cell.offsetHeight };
    const full = getComputedStyle(grid).gridTemplateColumns.split(' ').length === COLS, col = (grid.clientWidth + 16) / COLS, side = getComputedStyle(grid).direction === 'rtl' ? -1 : 1;
    let next = p;
    const move = (ev: PointerEvent) => {
      // below twelve columns a card is half or full width, so only its height can be pulled
      next = sized(p.id, full ? Math.round((box.w + (ev.clientX - from.x) * side + 16) / col) : p.w, Math.round((box.h + ev.clientY - from.y + 16) / ROW));
      setSizing(next);
    };
    const end = (ev: PointerEvent | KeyboardEvent) => {
      if (ev instanceof KeyboardEvent && ev.key !== 'Escape') return;
      window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', end); window.removeEventListener('pointercancel', end); window.removeEventListener('keydown', end);
      setSizing(undefined);
      if (ev.type === 'pointerup') resize(p, next.w, next.h);
    };
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', end); window.addEventListener('pointercancel', end); window.addEventListener('keydown', end);
  };
  const arrows = (e: React.KeyboardEvent, go: (x: number, y: number) => void) => {
    const to = ({ ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] } as Record<string, [number, number]>)[e.key];
    if (to) { e.preventDefault(); go(...to); }
  };

  return (
    <div className={cn('@container/board w-full', className)}>
      <p aria-live="polite" className="sr-only">{say}</p>
      <div ref={root} className={cn('relative grid grid-flow-dense grid-cols-2 gap-4 @2xl/board:auto-rows-[3.5rem] @2xl/board:grid-cols-6 @4xl/board:grid-cols-12', editing && 'min-h-40 select-none')}>
        {shown.map((p) => {
          const w = known.get(p.id)!, size = sizing?.id === p.id ? sizing : p, here = drag && moving === p.id;
          return (
            <div key={p.id} data-cell={p.id} data-flip={p.id} onPointerDown={editing ? start(p.id) : undefined} style={{ '--w': size.w, '--m': MID[size.w], '--p': size.w <= 3 ? 1 : 2, '--h': size.h } as React.CSSProperties}
              className={cn('group/cell @container/widget relative grid min-h-[calc(var(--h)*4.5rem-1rem)] min-w-0 rounded-[1.25rem] [grid-column:span_var(--p)] @2xl/board:min-h-0 @2xl/board:grid-rows-[minmax(0,1fr)] data-drag-ghost:h-[calc(var(--h)*4.5rem-1rem)] data-drag-ghost:grid-rows-[minmax(0,1fr)] @2xl/board:[grid-column:span_var(--m)] @2xl/board:[grid-row:span_var(--h)] @4xl/board:[grid-column:span_var(--w)]', editing && 'cursor-grab')}>
              <div inert={editing} className={cn('h-full min-w-0', here && 'invisible')}>{w.body}</div>
              {editing && here && <div className="absolute inset-0 rounded-[1.25rem] border-2 border-dashed border-primary/60 bg-primary/8" />}
              {editing && !here && (
                <>
                  <span aria-hidden className={cn('pointer-events-none absolute inset-0 rounded-[1.25rem] ring-1 ring-primary/35 transition-shadow group-hover/cell:ring-2 group-hover/cell:ring-primary', sizing?.id === p.id && 'ring-2 ring-primary')} />
                  <button type="button" data-grip data-move={p.id} aria-label={`Move ${w.title}`} title="Drag, or use the arrow keys" className={cn(round, 'start-1/2 top-0 w-10 -translate-x-1/2 -translate-y-1/2 cursor-grab touch-none rtl:translate-x-1/2')}
                    onKeyDown={(e) => arrows(e, (x, y) => { const i = placed.indexOf(p), to = between(i + x + y, 0, placed.length - 1); if (to !== i) { place(p.id, to); setRefocus(p.id); } })}><GripHorizontalIcon className="size-4" /></button>
                  <button type="button" data-no-drag aria-label={`Remove ${w.title}`} onClick={() => remove(p.id)} className={cn(round, 'end-0 top-0 -translate-y-1/2 translate-x-1/3 hover:bg-destructive hover:text-white rtl:-translate-x-1/3')}><XIcon className="size-3.5" /></button>
                  <button type="button" data-no-drag aria-label={`Resize ${w.title}`} title="Pull, or use the arrow keys" onPointerDown={pull(p)} onKeyDown={(e) => arrows(e, (x, y) => resize(p, p.w + x, p.h + y))}
                    className="absolute bottom-0 end-0 z-10 size-9 cursor-nwse-resize touch-none rounded-ee-[1.25rem] outline-none focus-visible:ring-2 focus-visible:ring-ring rtl:cursor-nesw-resize"><span aria-hidden className="absolute bottom-1.5 end-1.5 size-4 rounded-ee-xl border-b-[3px] border-e-[3px] border-primary" /></button>
                </>
              )}
            </div>
          );
        })}
        {!shown.length && (
          <div className="col-span-full grid place-items-center gap-3 rounded-[1.25rem] border-2 border-dashed px-6 py-16 text-center text-sm text-muted-foreground">
            {editing ? 'Drag a widget up here, or press Add.' : <>This board is empty.<Button size="sm" onClick={() => onEditingChange?.(true)}><PlusIcon />Add widgets</Button></>}
          </div>
        )}
      </div>

      {editing && (
        <div ref={tray} role="group" aria-label="Widgets to add" className="bottom-3 z-30 mt-6 [@media(min-height:40rem)]:sticky animate-slide-up select-none rounded-[1.25rem] border bg-popover p-4 text-popover-foreground shadow-[0_-8px_40px_-12px_rgb(0_0_0/0.25)]">
          <div className="flex items-center gap-3">
            <p className="min-w-0 flex-1 text-sm font-semibold">{spare.length ? 'Add a widget' : 'Everything is on your board'}<span className="ms-2 hidden font-normal text-muted-foreground @xl/board:inline">{spare.length ? 'Drag it up, or press Add.' : 'Drag cards to move them, pull a corner to resize.'}</span></p>
            {onEditingChange && <Button size="sm" onClick={() => onEditingChange(false)}><CheckIcon />Done</Button>}
          </div>
          {!!spare.length && (
            <ul className="-mx-4 mt-3 flex gap-3 overflow-x-auto px-4 pb-1">
              {spare.map((w) => {
                const wide = w.w * 88, small = 192 / wide; // drawn at its usual width, then made small
                return (
                  <li key={w.id} onPointerDown={start(`+${w.id}`)} className={cn('w-52 shrink-0 cursor-grab rounded-2xl border bg-background p-2 transition-shadow hover:shadow-md', drag?.id === `+${w.id}` && 'opacity-40')}>
                    <div inert aria-hidden className="pointer-events-none relative h-28 overflow-hidden rounded-xl bg-muted"><div className="@container/widget absolute start-0 top-0 origin-top-left rtl:origin-top-right" style={{ width: wide, height: w.h * ROW - 16, transform: `scale(${small})` }}>{w.body}</div></div>
                    <div className="mt-2 flex items-start gap-2 px-1 pb-0.5"><p className="min-w-0 flex-1 text-[13px] font-medium leading-snug">{w.title}{w.about && <span className="line-clamp-2 text-xs font-normal text-muted-foreground">{w.about}</span>}</p><Button size="xs" variant="soft" className="text-accent-foreground" aria-label={`Add ${w.title}`} onClick={() => add(w)}>Add</Button></div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

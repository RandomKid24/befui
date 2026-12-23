'use client';

import * as React from 'react';
import { GripVerticalIcon, XIcon } from '@/components/ui/icons';
import { cn } from '@/lib/utils';

export interface StageSize { width: number; height: number; /** False on a narrow stage, where panels stack under the backdrop. */ floating: boolean }
export interface PanelOffset { x: number; y: number }

const Stage = React.createContext<{ ref: React.RefObject<HTMLDivElement | null>; next: () => number; size: StageSize } | null>(null);

/**
 * A full-size scene (a map, a floor, a chart) with panels floating over it. When the stage itself is wide enough the panels float
 * and can be moved; below that the scene comes first and the panels follow it as a normal page. Your own classes can follow
 * the stage too: `@5xl/stage:` is 1024px, the default.
 */
export function FloatingStage({ backdrop, sceneClassName, height = 760, floatsFrom = 1024, className, children, ...props }: Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> & {
  /** The scene. A function gets the stage size, for scenes that are drawn in pixels. */
  backdrop?: React.ReactNode | ((size: StageSize) => React.ReactNode);
  /** Height of the scene on a narrow stage, such as `h-96`. */
  sceneClassName?: string;
  /** Height in pixels while the panels float. */
  height?: number;
  /** Width of the stage, in pixels, from which the panels float. */
  floatsFrom?: number;
  children?: React.ReactNode;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const top = React.useRef(10);
  const [size, setSize] = React.useState<StageSize>({ width: 1280, height, floating: true });
  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const read = () => el.clientWidth && setSize({ width: el.clientWidth, height, floating: el.clientWidth >= floatsFrom });
    read();
    const watch = new ResizeObserver(read);
    watch.observe(el);
    return () => watch.disconnect();
  }, [height, floatsFrom]);
  const value = React.useMemo(() => ({ ref, next: () => ++top.current, size }), [size]);
  return (
    <Stage.Provider value={value}>
      <div ref={ref} data-stage-floats={size.floating || undefined} className={cn('@container/stage relative isolate overflow-hidden bg-background text-foreground', className)} {...props}>
        <div className="relative flex flex-col gap-3 pb-3 in-data-stage-floats:block in-data-stage-floats:h-(--stage-h) in-data-stage-floats:pb-0" style={{ '--stage-h': `${height}px` } as React.CSSProperties}>
          <div className={cn('relative overflow-hidden in-data-stage-floats:absolute in-data-stage-floats:inset-0 in-data-stage-floats:h-auto', sceneClassName)}>{typeof backdrop === 'function' ? backdrop(size) : backdrop}</div>
          {children}
        </div>
      </div>
    </Stage.Provider>
  );
}

const corners = {
  'top-left': 'in-data-stage-floats:top-4 in-data-stage-floats:start-4',
  top: 'in-data-stage-floats:top-4 in-data-stage-floats:inset-x-0 in-data-stage-floats:mx-auto',
  'top-right': 'in-data-stage-floats:top-4 in-data-stage-floats:end-4',
  left: 'in-data-stage-floats:inset-y-0 in-data-stage-floats:my-auto in-data-stage-floats:start-4',
  right: 'in-data-stage-floats:inset-y-0 in-data-stage-floats:my-auto in-data-stage-floats:end-4',
  'bottom-left': 'in-data-stage-floats:bottom-4 in-data-stage-floats:start-4',
  bottom: 'in-data-stage-floats:bottom-4 in-data-stage-floats:inset-x-0 in-data-stage-floats:mx-auto',
  'bottom-right': 'in-data-stage-floats:bottom-4 in-data-stage-floats:end-4',
};

/** Keeps a panel inside the stage: how far it may move from where it was placed. Pure, so it can be tested. */
export const keepInside = (want: PanelOffset, home: { left: number; top: number; width: number; height: number }, stage: { width: number; height: number }, gap = 8): PanelOffset => ({
  x: Math.round(Math.max(gap - home.left, Math.min(stage.width - gap - home.width - home.left, want.x))),
  y: Math.round(Math.max(gap - home.top, Math.min(stage.height - gap - home.height - home.top, want.y))),
});

export function FloatingPanel({ title, note, at, x, y, width = 280, movable = true, bare, offset, onOffsetChange, onClose, actions, className, bodyClassName, style, children, ...props }: Omit<React.HTMLAttributes<HTMLElement>, 'title'> & {
  /** Names the panel. Without it there is no header, so nothing to drag. */
  title?: string;
  note?: React.ReactNode;
  /** A corner or edge to sit at. Or give `x` and `y`, any CSS length from the start and top. */
  at?: keyof typeof corners;
  x?: string;
  y?: string;
  width?: number | 'auto';
  /** The header can be dragged, or its grip moved with the arrow keys. */
  movable?: boolean;
  /** No surface: the content stands on the scene itself. */
  bare?: boolean;
  /** Where it was moved to, if you want to hold it yourself (to draw lines to it, or to save it). */
  offset?: PanelOffset;
  onOffsetChange?: (offset: PanelOffset) => void;
  onClose?: () => void;
  actions?: React.ReactNode;
  bodyClassName?: string;
}) {
  const stage = React.useContext(Stage);
  const el = React.useRef<HTMLElement>(null);
  const drag = React.useRef<{ px: number; py: number; from: PanelOffset } | null>(null);
  const [own, setOwn] = React.useState<PanelOffset>({ x: 0, y: 0 });
  const [z, setZ] = React.useState<number>();
  const id = React.useId();
  const at0 = offset ?? own;
  const can = movable && !!title;
  const raise = () => { if (stage && !bare) setZ(stage.next()); }; // bare ones are part of the scene, so they stay behind

  const move = (want: PanelOffset) => {
    const p = el.current;
    const s = stage?.ref.current;
    if (!p || !s || !stage.size.floating) return;
    const a = p.getBoundingClientRect();
    const b = s.getBoundingClientRect();
    const k = b.width / (s.offsetWidth || b.width) || 1; // the stage may be shown scaled down
    const next = keepInside(want, { left: (a.left - b.left) / k - at0.x, top: (a.top - b.top) / k - at0.y, width: a.width / k, height: a.height / k }, { width: b.width / k, height: b.height / k });
    setOwn(next);
    onOffsetChange?.(next);
  };
  // the stage got smaller: bring panels that were moved back inside
  const w = stage?.size.width;
  React.useEffect(() => { if (at0.x || at0.y) move(at0); }, [w]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section
      ref={el}
      aria-labelledby={title ? id : undefined}
      onPointerDownCapture={raise}
      onFocusCapture={raise}
      className={cn(
        'relative mx-3 min-w-0 in-data-stage-floats:absolute in-data-stage-floats:mx-0 in-data-stage-floats:w-(--panel-w) in-data-stage-floats:[translate:var(--panel-x)_var(--panel-y)]',
        !bare && 'flex flex-col rounded-xl border bg-card/95 text-card-foreground shadow-lg backdrop-blur-md in-data-stage-floats:max-h-[calc(100%-2rem)]',
        at ? corners[at] : 'in-data-stage-floats:start-(--panel-start) in-data-stage-floats:top-(--panel-top)',
        className,
      )}
      style={{ '--panel-w': width === 'auto' ? 'max-content' : `${width}px`, '--panel-x': `${at0.x}px`, '--panel-y': `${at0.y}px`, '--panel-start': x ?? '1rem', '--panel-top': y ?? '1rem', zIndex: z ?? 1, ...style } as React.CSSProperties}
      {...props}
    >
      {title && (
        <header
          className={cn('flex shrink-0 items-center gap-1 py-2 ps-4 pe-2', can && 'select-none in-data-stage-floats:cursor-grab in-data-stage-floats:touch-none in-data-stage-floats:active:cursor-grabbing')}
          onPointerDown={(e) => {
            if (!can || e.button || (e.target as HTMLElement).closest('button,a,input,select')) return;
            drag.current = { px: e.clientX, py: e.clientY, from: at0 };
            e.currentTarget.setPointerCapture?.(e.pointerId);
          }}
          onPointerMove={(e) => { const d = drag.current; if (d) move({ x: d.from.x + e.clientX - d.px, y: d.from.y + e.clientY - d.py }); }}
          onPointerUp={() => { drag.current = null; }}
          onPointerCancel={() => { drag.current = null; }}
        >
          <div className="min-w-0 flex-1 py-1">
            <h2 id={id} className="truncate text-sm font-semibold leading-5">{title}</h2>
            {note && <p className="truncate text-xs text-muted-foreground">{note}</p>}
          </div>
          {actions}
          {can && (
            <button
              type="button"
              aria-label={`Move ${title} with the arrow keys`}
              onKeyDown={(e) => {
                const step = { ArrowLeft: [-16, 0], ArrowRight: [16, 0], ArrowUp: [0, -16], ArrowDown: [0, 16] }[e.key];
                if (step) { e.preventDefault(); move({ x: at0.x + step[0]!, y: at0.y + step[1]! }); }
                if (e.key === 'Home') { e.preventDefault(); move({ x: 0, y: 0 }); }
              }}
              className="hidden size-7 place-items-center rounded-md text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring in-data-stage-floats:grid"
            ><GripVerticalIcon className="size-4" /></button>
          )}
          {onClose && <button type="button" aria-label={`Close ${title}`} onClick={onClose} className="grid size-7 place-items-center rounded-md text-muted-foreground outline-none hover:bg-secondary hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"><XIcon className="size-4" /></button>}
        </header>
      )}
      <div className={cn(!bare && 'min-h-0 overflow-y-auto px-4 pb-4', !bare && !title && 'pt-4', bodyClassName)}>{children}</div>
    </section>
  );
}

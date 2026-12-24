'use client';

import * as React from 'react';
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/dialog';
import { ColumnsIcon, MenuIcon, PlusIcon, SearchIcon, XIcon } from '@/components/ui/icons';
import { useDragLift, useFlip, useStretch } from '@/components/ui/motion-hooks';
import { cn } from '@/lib/utils';

export interface TabPage { label: string; icon?: React.ReactNode; /** A word beside the label in the menu, such as an amount. */ hint?: React.ReactNode; /** `go` opens another page on the other side when two are open, and here otherwise. `beside` always opens it on the other side. */ body: (go: (id: string) => void, beside: (id: string) => void) => React.ReactNode }
/** What to save: the open pages in order, the one in front, and the one beside it. */
export interface TabsState { open: readonly string[]; active: string; beside?: string }

/** Opens a page, next to the one in front. With `beside`, both stay on screen. */
export function openTab(s: TabsState, id: string, beside = false): TabsState {
  const open = s.open.includes(id) ? s.open : s.open.flatMap((o) => (o === (s.beside ?? s.active) ? [o, id] : [o])), all = open.includes(id) ? open : [...open, id];
  if (id === s.active) return s;
  if (beside) return { open: all, active: s.active, beside: id };
  return id === s.beside ? s : { open: all, active: id, beside: s.beside };
}
/** Closes a page. The page beside it, or else its neighbour, comes to the front. */
export function closeTab(s: TabsState, id: string): TabsState {
  const i = s.open.indexOf(id), open = s.open.filter((o) => o !== id);
  if (id === s.beside) return { open, active: s.active };
  if (id !== s.active) return { ...s, open };
  return s.beside ? { open, active: s.beside } : { open, active: open[Math.min(i, open.length - 1)] ?? '' };
}

const foot = 'absolute bottom-0 size-(--r)';
const quiet = 'grid shrink-0 place-items-center rounded-lg text-muted-foreground outline-none transition-colors hover:bg-foreground/8 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring';

/**
 * A desk for people who work in many records at once. Every page they open is a tab that is part of the sheet under it. Pull a tab onto the page, or press the
 * columns button in the menu, and two pages stand side by side; their tabs become one. Pages stay as they were left, also what was typed in them.
 * Tabs can be dragged, closed with the middle button or Delete, and moved with Shift and the arrow keys. On a narrow screen the open pages are a list.
 */
export function TabsShell({ brand, menu, page, value, onChange, find, actions, className }: {
  brand: React.ReactNode;
  /** The pages in the menu, by id. Records do not have to be in it. */
  menu: readonly { label: string; ids: readonly string[] }[];
  /** The page of an id. Return undefined when it no longer exists, and it is left out. */
  page: (id: string) => TabPage | undefined;
  value: TabsState;
  onChange: (next: TabsState) => void;
  /** Ids for a search. Without it, the search looks through the menu. */
  find?: (words: string) => readonly string[];
  actions?: React.ReactNode;
  className?: string;
}) {
  const root = React.useRef<HTMLDivElement>(null), strip = React.useRef<HTMLUListElement>(null), sheet = React.useRef<HTMLDivElement>(null), search = React.useRef<HTMLInputElement>(null);
  const [wide, setWide] = React.useState(true), [words, setWords] = React.useState(''), [side, setSide] = React.useState<'menu' | 'tabs'>(), [size, setSize] = React.useState(50), [refocus, setRefocus] = React.useState<string>();
  React.useLayoutEffect(() => {
    const el = root.current!, read = () => setWide(!el.offsetWidth || el.offsetWidth >= 800);
    read();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const open = value.open.filter((id) => page(id)), active = open.includes(value.active) ? value.active : (open[0] ?? ''), beside = wide && value.beside !== active && open.includes(value.beside ?? '') ? value.beside : undefined;
  const now: TabsState = { open, active, beside: value.beside !== active && open.includes(value.beside ?? '') ? value.beside : undefined }, tabs = open.filter((id) => id !== beside);
  // on a narrow screen there is one page, so its neighbour comes to the front instead
  const show = (id: string, next = false) => { setSide(undefined); onChange(!wide && id === now.beside ? { open, active: id, beside: active } : openTab(now, id, next && wide)); };
  const close = (id: string) => onChange(closeTab(now, id));
  const { edge, style } = useStretch(strip, (ul) => ul.querySelector<HTMLElement>('[data-front]')), flip = useFlip(strip);
  const { drag, start } = useDragLift<number | 'beside'>({
    locate: (x, y): number | 'beside' | null => {
      const s = sheet.current!.getBoundingClientRect(), t = strip.current!.getBoundingClientRect();
      if (y > s.top + 24 && y < s.bottom && x > s.left && x < s.right) return 'beside';
      if (y < t.top - 30 || y > t.bottom + 24) return null;
      const at = [...strip.current!.querySelectorAll<HTMLElement>('[data-tab]')].filter((el) => el.dataset.tab !== drag?.id).findIndex((el) => { const r = el.getBoundingClientRect(), mid = r.left + r.width / 2; return getComputedStyle(el).direction === 'rtl' ? x > mid : x < mid; });
      return at === -1 ? tabs.length - 1 : at;
    },
    drop: (id, slot, from) => {
      if (slot === 'beside') { const other = id === active ? tabs.find((o) => o !== id) : id; if (other) onChange(id === active ? { open, active: other, beside: id } : openTab(now, id, true)); return; }
      flip.from(id, from); order(id, slot);
    },
  });
  const order = (id: string, to: number) => { const rest = tabs.filter((o) => o !== id), next = [...rest.slice(0, to), id, ...rest.slice(to)]; onChange({ ...now, open: next.flatMap((o) => (o === active && beside ? [o, beside] : [o])) }); };
  React.useEffect(() => { if (refocus) { strip.current?.querySelector<HTMLElement>(`[data-name="${CSS.escape(refocus)}"]`)?.focus(); setRefocus(undefined); } }, [refocus]);
  React.useEffect(() => { const el = strip.current?.querySelector<HTMLElement>('[data-front]'); if (el) strip.current!.parentElement!.scrollLeft = el.offsetLeft - 24; }, [active, beside]);

  // the line follows the pointer without drawing the pages again; the width is kept on release
  const pulled = React.useRef<number>(undefined), columns = (at: number) => `minmax(0,${at}fr) 1px minmax(0,${100 - at}fr)`;
  const pull = (e: React.PointerEvent<HTMLDivElement>) => { const r = sheet.current!.getBoundingClientRect(), part = ((e.clientX - r.left) / r.width) * 100; pulled.current = Math.max(28, Math.min(72, getComputedStyle(sheet.current!).direction === 'rtl' ? 100 - part : part)); sheet.current!.style.gridTemplateColumns = columns(pulled.current); };
  const found = words.trim() ? (find?.(words.trim()) ?? [...new Set(menu.flatMap((g) => g.ids))].filter((id) => page(id)?.label.toLowerCase().includes(words.trim().toLowerCase()))) : undefined;

  const list = (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex h-14 shrink-0 items-center px-4">{brand}</div>
      <label className="mx-3 flex h-9 shrink-0 items-center gap-2 rounded-xl bg-(--sheet) px-3 text-[13px] focus-within:ring-2 focus-within:ring-ring"><SearchIcon className="size-4 text-muted-foreground" /><input ref={search} value={words} onChange={(e) => setWords(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && found?.[0]) { show(found[0]); setWords(''); } if (e.key === 'Escape') setWords(''); }} aria-label="Find a page" placeholder="Find and open" className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground" /></label>
      <nav aria-label="Pages" className="mt-3 min-h-0 flex-1 overflow-y-auto px-3 pb-3">
        {(found ? [{ label: found.length ? 'Found' : 'Nothing found', ids: found }] : menu).map((g) => (
          <div key={g.label} className="mb-4"><p className="mb-1 px-2 text-xs text-foreground/70">{g.label}</p><ul>{g.ids.map((id) => { const p = page(id); if (!p) return null; const on = id === active || id === beside; return (
            <li key={id} className="group/row relative">
              <button type="button" aria-current={on ? 'page' : undefined} onClick={() => { show(id); setWords(''); }} className={cn('flex h-9 w-full items-center gap-2.5 rounded-xl px-2 text-start text-[13px] outline-none transition-colors hover:bg-foreground/6 focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-4 [&_svg]:shrink-0', on ? 'font-medium text-foreground' : 'text-foreground/75')}>
                {p.icon}<span className="min-w-0 flex-1 truncate">{p.label}</span>{p.hint && <span className={cn('text-xs tabular-nums text-foreground/70', wide && 'group-focus-within/row:invisible group-hover/row:invisible')}>{p.hint}</span>}
                {open.includes(id) && <span className="size-1.5 rounded-full bg-primary"><span className="sr-only">open</span></span>}
              </button>
              {wide && id !== active && <button type="button" aria-label={`Open ${p.label} beside this page`} title="Open beside" onClick={() => show(id, true)} className={cn(quiet, 'absolute end-5 top-1 size-7 opacity-0 focus-visible:opacity-100 group-hover/row:opacity-100')}><ColumnsIcon className="size-4" /></button>}
            </li>
          ); })}</ul></div>
        ))}
      </nav>
    </div>
  );
  const tab = (id: string) => {
    const p = page(id)!, on = id === active || id === beside;
    return (
      <div key={id} className={cn('group/tab relative flex min-w-0 items-center', drag?.id === id && 'opacity-40')}>
        <button type="button" data-name={id} aria-current={on ? 'page' : undefined} onPointerDown={start(id)} onClick={() => show(id)} onAuxClick={(e) => e.button === 1 && close(id)}
          onKeyDown={(e) => { if (e.key === 'Delete') close(id); const by = e.shiftKey ? (e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0) : 0, i = tabs.indexOf(id); if (by && i >= 0 && tabs[i + by]) { e.preventDefault(); order(id, i + by); setRefocus(id); } }}
          className={cn('flex h-10 min-w-0 max-w-52 select-none items-center gap-2 rounded-t-xl pe-9 ps-3.5 text-[13px] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring [&>*]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0', on ? 'font-medium text-foreground' : 'text-foreground/70 hover:text-foreground')}>{p.icon}<span className="truncate">{p.label}</span></button>
        <button type="button" aria-label={`Close ${p.label}`} onClick={() => close(id)} className={cn(quiet, 'absolute end-2 size-6 rounded-md', !on && 'opacity-0 focus-visible:opacity-100 group-hover/tab:opacity-100')}><XIcon className="size-3.5" /></button>
      </div>
    );
  };

  return (
    <div ref={root} className={cn('flex overflow-hidden bg-(--desk) text-start text-foreground [--desk:color-mix(in_oklab,var(--foreground)_7%,var(--background))] [--sheet:var(--background)]', className)}>
      {wide && <aside className="w-[clamp(12rem,22%,15rem)] shrink-0">{list}</aside>}
      <div className={cn('flex min-w-0 flex-1 flex-col', wide ? 'pb-2.5 pe-2.5' : 'p-2')}>
        <header className="flex h-14 shrink-0 items-end gap-2">
          {wide ? (
            <div className="min-w-0 flex-1 overflow-x-auto [scrollbar-width:none]">
              <ul ref={strip} className="relative flex w-max ps-9 pe-6 pt-2">
                {edge && <li aria-hidden className="absolute rounded-t-[0.9rem] bg-(--sheet) [--r:0.9rem] motion-reduce:!transition-none" style={{ ...style, bottom: 0, height: 40 }}><span className={cn(foot, '-left-(--r) [background:radial-gradient(circle_at_0_0,transparent_calc(var(--r)-0.5px),var(--sheet)_var(--r))]')} /><span className={cn(foot, '-right-(--r) [background:radial-gradient(circle_at_100%_0,transparent_calc(var(--r)-0.5px),var(--sheet)_var(--r))]')} /></li>}
                {tabs.map((id, i) => <li key={id} data-tab={id} data-flip={id} data-front={id === active ? '' : undefined} className={cn('relative flex', typeof drag?.slot === 'number' && drag.slot === i && drag.id !== id && 'before:absolute before:inset-y-2 before:-start-px before:w-0.5 before:rounded-full before:bg-primary')}>{tab(id)}{id === active && beside && <><span aria-hidden className="my-2.5 w-px shrink-0 bg-border" />{tab(beside)}</>}</li>)}
              </ul>
            </div>
          ) : (
            <div className="flex min-w-0 flex-1 items-center gap-1 self-center"><button type="button" aria-label="Menu" onClick={() => setSide('menu')} className={cn(quiet, 'size-10')}><MenuIcon className="size-5" /></button><p className="min-w-0 flex-1 truncate font-semibold tracking-tight">{page(active)?.label}</p><button type="button" aria-label={`${open.length} open pages`} onClick={() => setSide('tabs')} className={cn(quiet, 'size-10')}><span className="grid size-6 place-items-center rounded-md border-2 border-current text-xs font-semibold tabular-nums">{open.length}</span></button></div>
          )}
          <div className="flex shrink-0 items-center gap-1 self-center">{wide && <button type="button" aria-label="Open another page" onClick={() => search.current?.focus()} className={cn(quiet, 'size-9')}><PlusIcon className="size-4" /></button>}{actions}</div>
        </header>
        <main ref={sheet} className="relative grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)] overflow-hidden rounded-[1.25rem] bg-(--sheet)" style={{ gridTemplateColumns: beside ? columns(size) : 'minmax(0,1fr)' }}>
          {open.map((id) => { const at = id === active ? 1 : id === beside ? 3 : 0; return <section key={id} hidden={!at} aria-label={page(id)!.label} className="@container/page row-start-1 min-w-0 overflow-y-auto" style={{ gridColumn: at || undefined }}>{page(id)!.body((to) => (at === 3 ? onChange({ ...openTab({ ...now, beside: undefined }, to), beside: to === id ? undefined : id }) : show(to, !!beside)), (to) => (at === 3 ? onChange({ ...openTab({ ...now, beside: undefined }, to), beside: id }) : show(to, true)))}</section>; })}
          {beside && <div role="separator" aria-label="Width of the two pages" aria-orientation="vertical" aria-valuenow={Math.round(size)} aria-valuemin={28} aria-valuemax={72} tabIndex={0} onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)} onPointerMove={(e) => e.currentTarget.hasPointerCapture(e.pointerId) && pull(e)} onLostPointerCapture={() => { if (pulled.current !== undefined) setSize(pulled.current); pulled.current = undefined; }} onKeyDown={(e) => { const by = e.key === 'ArrowLeft' ? -3 : e.key === 'ArrowRight' ? 3 : 0; if (by) { e.preventDefault(); setSize((v) => Math.max(28, Math.min(72, v + by))); } }}
            className="group/split relative col-start-2 row-start-1 cursor-col-resize touch-none bg-border outline-none"><span className="absolute -inset-x-2 inset-y-0" /><span className="absolute left-1/2 top-1/2 h-10 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-border ring-4 ring-(--sheet) transition-colors group-hover/split:bg-primary group-focus-visible/split:bg-primary" /></div>}
          {!open.length && <div className="grid place-content-center gap-1 p-8 text-center text-sm text-muted-foreground"><p className="font-medium text-foreground">No page is open</p>Pick one from the menu.</div>}
          {drag && drag.slot === 'beside' && <div aria-hidden style={{ width: `calc(${beside ? 100 - size : 50}% - 1.125rem)` }} className="pointer-events-none absolute inset-y-3 end-3 z-20 animate-in rounded-2xl border-2 border-dashed border-primary bg-primary/10" />}
        </main>
      </div>
      <Sheet open={!!side && !wide} onOpenChange={(o) => !o && setSide(undefined)}>
        <SheetContent side={side === 'tabs' ? 'right' : 'left'} aria-describedby={undefined} className="w-72 max-w-[85vw] gap-0 bg-secondary p-0 [--sheet:var(--background)]">
          <SheetTitle className={side === 'tabs' ? 'px-4 py-4 text-base' : 'sr-only'}>{side === 'tabs' ? 'Open pages' : 'Menu'}</SheetTitle>
          {side === 'tabs' ? <ul className="grid gap-1 px-3">{open.map((id) => <li key={id} className={cn('flex items-center rounded-xl', id === active && 'bg-background')}><button type="button" aria-current={id === active ? 'page' : undefined} onClick={() => show(id)} className="flex h-11 min-w-0 flex-1 items-center gap-2.5 rounded-xl px-3 text-start text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-4 [&_svg]:shrink-0">{page(id)!.icon}<span className="truncate">{page(id)!.label}</span></button><button type="button" aria-label={`Close ${page(id)!.label}`} onClick={() => close(id)} className={cn(quiet, 'me-1.5 size-9')}><XIcon className="size-4" /></button></li>)}</ul> : list}
        </SheetContent>
      </Sheet>
    </div>
  );
}

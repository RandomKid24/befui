'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { ChevronRightIcon, SearchIcon } from './icons';
import { Input } from './input';

export interface HierarchyNode {
  id: string;
  label: string;
  /** Quiet second line: who leads it, a code, a place. */
  description?: string;
  /** Icon or avatar before the label. */
  icon?: React.ReactNode;
  /** This node's own number (people, money, stock). A parent shows its own plus everything under it. */
  value?: number;
  /** Badge or status at the end of the row. */
  meta?: React.ReactNode;
  children?: HierarchyNode[];
}

export interface HierarchyProps {
  nodes: HierarchyNode[];
  selected?: string;
  /** Called with the node and its path from the top, the node itself last. */
  onSelect?: (node: HierarchyNode, path: HierarchyNode[]) => void;
  /** `'all'`, how many levels start open, or the ids that start open. The way to `selected` is always open. */
  defaultExpanded?: 'all' | number | string[];
  /** Shows a search box with an expand and collapse all button. */
  searchable?: boolean;
  searchPlaceholder?: string;
  /** What `value` counts, for tooltips and screen readers: "people". */
  valueLabel?: string;
  formatValue?: (value: number) => string;
  /** Buttons for a row, shown on hover, on keyboard focus, and on the selected row on touch screens. */
  actions?: (node: HierarchyNode) => React.ReactNode;
  'aria-label'?: string;
  className?: string;
}

interface Row {
  node: HierarchyNode;
  path: HierarchyNode[];
  parent?: string;
  index: number;
  siblings: number;
  /** One per level above: does the line go on below this row, and is it part of the way to the selected node? */
  guides: { on: boolean; lit: boolean }[];
  /** The elbow into this row is part of the way to the selected node. */
  lit: boolean;
}

const isBranch = (n: HierarchyNode) => !!n.children?.length;

/** The nodes from the top down to `id`, or an empty list. */
function pathTo(nodes: HierarchyNode[], id?: string): HierarchyNode[] {
  if (id === undefined) return [];
  for (const n of nodes) {
    if (n.id === id) return [n];
    const below = pathTo(n.children ?? [], id);
    if (below.length) return [n, ...below];
  }
  return [];
}

function branchIds(nodes: HierarchyNode[], levels = Infinity): string[] {
  return levels <= 0 ? [] : nodes.filter(isBranch).flatMap((n) => [n.id, ...branchIds(n.children!, levels - 1)]);
}

/** Keeps matches, everything above them, and everything below a branch that matches. */
function prune(nodes: HierarchyNode[], q: string): HierarchyNode[] {
  return nodes.flatMap((n) => {
    if (`${n.label} ${n.description ?? ''}`.toLowerCase().includes(q)) return [n];
    const children = prune(n.children ?? [], q);
    return children.length ? [{ ...n, children }] : [];
  });
}

function Marked({ text, q }: { text: string; q: string }) {
  const at = q ? text.toLowerCase().indexOf(q) : -1;
  if (at < 0) return <>{text}</>;
  return <>{text.slice(0, at)}<mark className="rounded-sm bg-primary/20 text-inherit">{text.slice(at, at + q.length)}</mark>{text.slice(at + q.length)}</>;
}

/**
 * Any parent and child data as a vertical tree: departments, locations, categories, accounts, parts. Lines join each
 * child to its parent, and the way from the top to the selected item is drawn in the accent colour. Numbers add up the
 * tree. Up and Down walk the rows, Right opens, Left closes or goes to the parent, `*` opens every sibling, letters jump.
 */
export function Hierarchy({
  nodes,
  selected,
  onSelect,
  defaultExpanded = 1,
  searchable = false,
  searchPlaceholder = 'Search',
  valueLabel,
  formatValue = (v) => v.toLocaleString(),
  actions,
  'aria-label': label = 'Hierarchy',
  className,
}: HierarchyProps) {
  const [open, setOpen] = React.useState(() => new Set(Array.isArray(defaultExpanded) ? defaultExpanded : branchIds(nodes, defaultExpanded === 'all' ? Infinity : defaultExpanded)));
  const [query, setQuery] = React.useState('');
  const [focus, setFocus] = React.useState<string>();
  const root = React.useRef<HTMLUListElement>(null);
  const q = query.trim().toLowerCase();

  // A new selection opens the way to itself; after that the user may close it again.
  const [revealed, setRevealed] = React.useState<string>();
  if (selected !== revealed) {
    setRevealed(selected);
    const above = pathTo(nodes, selected).slice(0, -1).filter((n) => !open.has(n.id));
    if (above.length) setOpen(new Set([...open, ...above.map((n) => n.id)]));
  }

  const totals = React.useMemo(() => {
    const out = new Map<string, number>();
    const add = (n: HierarchyNode): number | undefined => {
      const parts = [n.value, ...(n.children ?? []).map(add)].filter((v) => v !== undefined);
      if (!parts.length) return undefined;
      const sum = parts.reduce((a, b) => a + b, 0);
      out.set(n.id, sum);
      return sum;
    };
    nodes.forEach(add);
    return out;
  }, [nodes]);

  const shown = React.useMemo(() => (q ? prune(nodes, q) : nodes), [nodes, q]);
  // while searching, the branches that lead to a match are open whatever the user had closed
  const expanded = React.useMemo(() => (q ? new Set(branchIds(shown)) : open), [q, shown, open]);

  const rows = React.useMemo(() => {
    const way = pathTo(shown, selected).map((n) => n.id);
    const out: Row[] = [];
    const walk = (list: HierarchyNode[], path: HierarchyNode[], guides: Row['guides']) => {
      const depth = path.length;
      const onWay = depth === 0 || path[depth - 1]!.id === way[depth - 1];
      const target = onWay ? list.findIndex((n) => n.id === way[depth]) : -1;
      list.forEach((node, index) => {
        const here = depth ? [...guides, { on: index < list.length - 1, lit: index < target }] : guides;
        const nodePath = [...path, node];
        out.push({ node, path: nodePath, parent: path[depth - 1]?.id, index, siblings: list.length, guides: here, lit: index === target });
        if (isBranch(node) && expanded.has(node.id)) walk(node.children!, nodePath, here);
      });
    };
    walk(shown, [], []);
    return { list: out, way: new Set(way.slice(0, -1)) };
  }, [shown, expanded, selected]);

  const list = rows.list;
  const tabStop = (list.find((r) => r.node.id === focus) ?? list.find((r) => r.node.id === selected) ?? list[0])?.node.id;
  const allOpen = React.useMemo(() => branchIds(nodes).every((id) => open.has(id)), [nodes, open]);

  const toggle = (ids: string[], on: boolean) => setOpen((s) => { const n = new Set(s); ids.forEach((id) => (on ? n.add(id) : n.delete(id))); return n; });
  const go = (id?: string) => {
    if (id === undefined) return;
    setFocus(id);
    root.current?.querySelector<HTMLElement>(`[data-node="${CSS.escape(id)}"]`)?.focus();
  };
  const pick = (r: Row) => {
    const branch = isBranch(r.node);
    if (onSelect) { onSelect(r.node, r.path); if (branch) toggle([r.node.id], true); }
    else if (branch) toggle([r.node.id], !expanded.has(r.node.id));
  };

  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.target !== e.currentTarget || e.metaKey || e.ctrlKey || e.altKey) return; // a button inside the row handles its own keys
    const r = list[i]!;
    const branch = isBranch(r.node);
    const isOpen = branch && expanded.has(r.node.id);
    const jump = () => {
      const key = e.key.toLowerCase();
      return [...list.slice(i + 1), ...list.slice(0, i)].find((x) => x.node.label.toLowerCase().startsWith(key))?.node.id;
    };
    const [into, out] = getComputedStyle(e.currentTarget).direction === 'rtl' ? ['ArrowLeft', 'ArrowRight'] : ['ArrowRight', 'ArrowLeft'];
    if (e.key === 'ArrowDown') go(list[i + 1]?.node.id);
    else if (e.key === 'ArrowUp') go(list[i - 1]?.node.id);
    else if (e.key === 'Home') go(list[0]?.node.id);
    else if (e.key === 'End') go(list[list.length - 1]?.node.id);
    else if (e.key === into) { if (isOpen) go(list[i + 1]?.node.id); else if (branch) toggle([r.node.id], true); }
    else if (e.key === out) { if (isOpen && !q) toggle([r.node.id], false); else go(r.parent); }
    else if (e.key === 'Enter' || e.key === ' ') pick(r);
    else if (e.key === '*') toggle(list.filter((x) => x.parent === r.parent && isBranch(x.node)).map((x) => x.node.id), true);
    else if (e.key.length === 1) go(jump());
    else return;
    e.preventDefault();
  };

  return (
    <div className={cn('min-w-0 text-sm', className)}>
      {searchable && (
        <div className="mb-2 flex items-center gap-2">
          <div className="min-w-0 flex-1">
            <Input
              type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={searchPlaceholder} aria-label={searchPlaceholder}
              leftIcon={<SearchIcon className="size-4" />}
              onKeyDown={(e) => { if (e.key === 'ArrowDown') { e.preventDefault(); go(tabStop); } else if (e.key === 'Escape' && query) { e.preventDefault(); setQuery(''); } }}
            />
          </div>
          <button
            type="button" disabled={!!q} onClick={() => setOpen(new Set(allOpen ? [] : branchIds(nodes)))}
            className="h-(--control-h) shrink-0 rounded-md px-2.5 text-[13px] font-medium text-muted-foreground outline-none transition-colors duration-(--dur-fast) hover:bg-secondary hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50"
          >
            {allOpen ? 'Collapse all' : 'Expand all'}
          </button>
        </div>
      )}
      {q && !list.length && <p className="px-2 py-6 text-center text-[13px] text-muted-foreground">Nothing matches “{query.trim()}”</p>}
      <ul ref={root} role="tree" aria-label={label} hidden={!list.length} className="[--line:color-mix(in_oklab,var(--muted-foreground)_40%,var(--background))]">
        {list.map((r, i) => {
          const { node } = r;
          const branch = isBranch(node);
          const isOpen = branch && expanded.has(node.id);
          const isSelected = node.id === selected;
          const total = totals.get(node.id);
          const own = branch && node.value !== undefined && node.value !== total ? node.value : undefined;
          const unit = valueLabel ? ` ${valueLabel}` : '';
          return (
            <li
              key={node.id}
              role="treeitem"
              data-node={node.id}
              aria-level={r.path.length}
              aria-posinset={r.index + 1}
              aria-setsize={r.siblings}
              aria-expanded={branch ? isOpen : undefined}
              aria-selected={isSelected}
              tabIndex={node.id === tabStop ? 0 : -1}
              onKeyDown={(e) => onKey(e, i)}
              onFocus={() => setFocus(node.id)}
              onClick={() => pick(r)}
              className="group/row flex cursor-pointer select-none outline-none transition-[opacity,translate] duration-(--dur-base) ease-out starting:-translate-y-1 starting:opacity-0"
            >
              {r.guides.map((g, level) => {
                const last = level === r.guides.length - 1;
                return (
                  <span key={level} aria-hidden className="relative w-6 shrink-0">
                    {last && <span className={cn('absolute -top-px start-3 h-[calc(50%+1px)] rounded-es-lg border-b border-s border-(color:--line)', branch ? 'w-[15px]' : 'w-5', r.lit && 'z-10 border-primary')} />}
                    {g.on && <span className={cn('absolute -bottom-px -top-px start-3 border-s border-(color:--line)', g.lit && 'z-10 border-primary')} />}
                  </span>
                );
              })}
              <span aria-hidden className="relative grid w-6 shrink-0 place-items-center">
                {isOpen && <span className={cn('absolute -bottom-px start-3 top-1/2 border-s border-(color:--line)', rows.way.has(node.id) && 'border-primary')} />}
                {branch ? (
                  <span
                    onClick={(e) => { e.stopPropagation(); if (!q) toggle([node.id], !isOpen); }}
                    className={cn('relative z-20 grid size-[18px] place-items-center rounded-[5px] border border-(color:--line) bg-background text-muted-foreground transition-colors duration-(--dur-fast) after:absolute after:-inset-2 hover:border-primary hover:text-foreground', rows.way.has(node.id) && 'border-primary text-primary')}
                  >
                    <ChevronRightIcon className={cn('size-3 transition-transform duration-(--dur-fast)', isOpen ? 'rotate-90' : 'rtl:rotate-180')} />
                  </span>
                ) : (
                  <span className={cn('relative size-1.5 rounded-full bg-muted-foreground/50', isSelected && 'bg-primary')} />
                )}
              </span>
              <span
                className={cn(
                  'my-px flex min-h-9 min-w-0 flex-1 items-center gap-2.5 rounded-md px-2 py-1 transition-colors duration-(--dur-fast) group-hover/row:bg-secondary group-focus-visible/row:ring-2 group-focus-visible/row:ring-inset group-focus-visible/row:ring-ring/50',
                  isSelected && 'bg-accent text-accent-foreground group-hover/row:bg-accent',
                )}
              >
                {node.icon && <span className="flex shrink-0 text-muted-foreground [&>svg]:size-4">{node.icon}</span>}
                <span className="grid min-w-0 flex-1 leading-tight">
                  <span className={cn('truncate', branch && 'font-medium', r.path.length === 1 && 'font-semibold')}><Marked text={node.label} q={q} /></span>
                  {node.description && <span className="truncate text-xs text-muted-foreground"><Marked text={node.description} q={q} /></span>}
                </span>
                {actions && (
                  <span className="hidden shrink-0 items-center gap-0.5 group-focus-within/row:flex group-hover/row:flex group-focus/row:flex [@media(hover:none)]:group-aria-selected/row:flex" onClick={(e) => e.stopPropagation()}>
                    {actions(node)}
                  </span>
                )}
                {node.meta}
                {total !== undefined && (
                  <span
                    title={`${formatValue(total)}${unit}${own !== undefined ? `, ${formatValue(own)} directly` : ''}`}
                    className={cn('min-w-8 shrink-0 text-end text-[13px] tabular-nums', branch ? 'font-medium' : 'text-muted-foreground', isSelected && 'text-inherit')}
                  >
                    {formatValue(total)}{valueLabel && <span className="sr-only"> {valueLabel}</span>}
                  </span>
                )}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

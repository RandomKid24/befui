'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { Hierarchy, type HierarchyNode } from '@/components/ui/hierarchy';
import { ChevronDownIcon } from '@/components/ui/icons';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

export interface TreeSelectProps {
  nodes: HierarchyNode[];
  /** Picked ids. Without `multiple` it holds one id at most. */
  value: string[];
  onChange: (value: string[]) => void;
  /** Tick boxes: ticking a parent ticks everything under it. */
  multiple?: boolean;
  placeholder?: string;
  searchPlaceholder?: string;
  /** How many levels are open when the list opens. */
  openLevels?: number;
  /** Sends the ids with the form around it. */
  name?: string;
  id?: string;
  disabled?: boolean;
  'aria-label'?: string;
  'aria-invalid'?: boolean;
  className?: string;
}

/** The picked nodes with their parent. A picked parent stands for what is under it, so its children are left out. */
function picked(nodes: HierarchyNode[], ids: Set<string>, parent?: HierarchyNode): { node: HierarchyNode; parent?: HierarchyNode }[] {
  return nodes.flatMap((node) => (ids.has(node.id) ? [{ node, parent }] : picked(node.children ?? [], ids, node)));
}

/** A form field that picks from a tree: a department, a location, a category. One, or many with tick boxes. */
export function TreeSelect({ nodes, value, onChange, multiple = false, placeholder = 'Select', searchPlaceholder = 'Search', openLevels = 1, name, id, disabled, className, ...aria }: TreeSelectProps) {
  const [open, setOpen] = React.useState(false);
  const chosen = React.useMemo(() => picked(nodes, new Set(value)), [nodes, value]);
  const first = chosen[0];
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button" id={id} disabled={disabled} aria-haspopup="tree" {...aria}
          className={cn('flex h-(--control-h) w-64 max-w-full items-center justify-between gap-2 rounded-md border border-input bg-background px-3 text-sm outline-none transition-[border,box-shadow] hover:border-muted-foreground/40 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/25 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive data-[state=open]:border-ring', className)}
        >
          <span className={cn('min-w-0 truncate', !first && 'text-muted-foreground')}>
            {!first ? placeholder : multiple ? chosen.slice(0, 2).map((c) => c.node.label).join(', ') : first.node.label}
            {!multiple && first?.parent && <span className="text-muted-foreground"> in {first.parent.label}</span>}
          </span>
          <span className="flex shrink-0 items-center gap-1.5 text-muted-foreground">
            {chosen.length > 2 && <span className="text-xs tabular-nums">+{chosen.length - 2}</span>}
            <ChevronDownIcon className="size-4" />
          </span>
        </button>
      </PopoverTrigger>
      {name && value.map((v) => <input key={v} type="hidden" name={name} value={v} />)}
      <PopoverContent align="start" aria-label={aria['aria-label'] ?? placeholder} className="w-(--radix-popover-trigger-width) min-w-72 max-w-[calc(100vw-2rem)] p-2">
        <Hierarchy
          nodes={nodes} searchable searchPlaceholder={searchPlaceholder} defaultExpanded={openLevels} aria-label={aria['aria-label'] ?? placeholder}
          className="[&_[role=tree]]:max-h-72 [&_[role=tree]]:overflow-y-auto"
          {...(multiple ? { checked: value, onCheck: onChange } : { selected: value[0], onSelect: (n: HierarchyNode) => { onChange([n.id]); setOpen(false); } })}
        />
        {multiple && (
          <div className="mt-2 flex items-center justify-between border-t px-2 pt-2 text-[13px] text-muted-foreground">
            <span aria-live="polite">{chosen.length ? `${chosen.length} picked` : 'Nothing picked'}</span>
            <button type="button" disabled={!value.length} onClick={() => onChange([])} className="rounded-sm font-medium text-foreground outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring/50 disabled:opacity-50">Clear</button>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}

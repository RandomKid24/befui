# Context menu (`context-menu`)

> Right-click menu with items, shortcuts, checkbox items, labels and nested submenus.

Group: Overlays. See it work: https://befui.vercel.app/#/components/context-menu

## When to use it

- Ask, explain, show on top (right click). Others for this job: `image-viewer`, `shortcuts-dialog` (opens on ?), `dialog` (also Sheet, a side panel), `alert-dialog` (before something destructive), `popconfirm` (small are-you-sure).

## Add it

```bash
npx github:RandomKid24/befui add context-menu
```

```tsx
import { ContextMenu, ContextMenuTrigger, ContextMenuGroup, ContextMenuSub, ContextMenuContent, ContextMenuItem, ContextMenuCheckboxItem, ContextMenuSubTrigger, ContextMenuSubContent, ContextMenuLabel, ContextMenuSeparator, ContextMenuShortcut } from '@/components/ui/context-menu';
```

The file lands in `src/components/ui/context-menu.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md). npm packages: `@radix-ui/react-context-menu`.

## Props

### ContextMenu
Right-click (or long-press on touch) menu. Wrap any element in ContextMenuTrigger asChild.

- `children`: `React.ReactNode`
- `open`: `boolean`
- `onOpenChange`: `(open: boolean) => void`
- `dir`: `Direction`
- `modal`: `boolean`

### ContextMenuTrigger

- `disabled`: `boolean`

Also takes <span> attributes.

### ContextMenuGroup

Takes <div> attributes.

### ContextMenuSub

- `children`: `React.ReactNode`
- `open`: `boolean`
- `defaultOpen`: `boolean`
- `onOpenChange`: `(open: boolean) => void`

### ContextMenuContent

- `onDismiss`: `() => void`
- `disableOutsidePointerEvents`: `boolean`
- `disableOutsideScroll`: `boolean`. Whether scrolling outside the `MenuContent` should be prevented (default: `false`)
- `trapFocus`: `boolean`. Whether focus should be trapped within the `MenuContent` (default: false)
- `alignOffset`: `number`
- `loop`: `boolean`. Whether keyboard navigation should loop around

Also takes <div> attributes, the placing and dismiss props of its Radix part.

### ContextMenuItem

- `destructive`: `boolean`
- `disabled`: `boolean`
- `textValue`: `string`
- `onSelect`: `(event: Event) => void`

Also takes <div> attributes.

### ContextMenuCheckboxItem

- `disabled`: `boolean`
- `textValue`: `string`
- `onSelect`: `(event: Event) => void`
- `checked`: `boolean | 'indeterminate'`
- `onCheckedChange`: `(checked: boolean) => void`

Also takes <div> attributes.

### ContextMenuSubTrigger

- `disabled`: `boolean`
- `textValue`: `string`

Also takes <div> attributes.

### ContextMenuSubContent

- `onDismiss`: `() => void`
- `disableOutsidePointerEvents`: `boolean`
- `disableOutsideScroll`: `boolean`. Whether scrolling outside the `MenuContent` should be prevented (default: `false`)
- `trapFocus`: `boolean`. Whether focus should be trapped within the `MenuContent` (default: false)
- `sideOffset`: `number`
- `alignOffset`: `number`
- `loop`: `boolean`. Whether keyboard navigation should loop around
- `align`: `AlignSubContent`. Controls the direction the subcontent appears from its anchor menu item Default: start

Also takes <div> attributes, the placing and dismiss props of its Radix part.

### ContextMenuLabel

Takes <div> attributes.

### ContextMenuSeparator

Takes <div> attributes.

### ContextMenuShortcut

Takes <span> attributes.

## Example

```tsx
import * as React from 'react';
import { CopyIcon, DownloadIcon, FolderInputIcon, LinkIcon, EditIcon, TrashIcon } from '@/components/ui/icons';
import { ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem, ContextMenuLabel, ContextMenuSeparator, ContextMenuShortcut, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuTrigger } from '@/components/ui/context-menu';
import { toast } from '@/components/ui/toast';

export default function ContextMenuDemo() {
  const [starred, setStarred] = React.useState(false);
  return (
    <ContextMenu>
        <ContextMenuTrigger asChild>
          <div className="grid h-40 w-72 cursor-context-menu place-items-center rounded-xl border border-dashed text-sm text-muted-foreground select-none">
            <div className="text-center">
              <p className="font-medium text-foreground">Q3-budget.xlsx</p>
              <p>Right-click anywhere here</p>
            </div>
          </div>
        </ContextMenuTrigger>
        <ContextMenuContent className="w-56">
          <ContextMenuLabel>Q3-budget.xlsx</ContextMenuLabel>
          <ContextMenuItem onSelect={() => toast.info('Renaming')}><EditIcon /> Rename <ContextMenuShortcut>F2</ContextMenuShortcut></ContextMenuItem>
          <ContextMenuItem onSelect={() => toast.success('Copied')}><CopyIcon /> Duplicate <ContextMenuShortcut>⌘D</ContextMenuShortcut></ContextMenuItem>
          <ContextMenuSub>
            <ContextMenuSubTrigger><FolderInputIcon /> Move to</ContextMenuSubTrigger>
            <ContextMenuSubContent className="w-44">
              <ContextMenuItem>Finance</ContextMenuItem>
              <ContextMenuItem>Archive</ContextMenuItem>
              <ContextMenuItem>Shared drive</ContextMenuItem>
            </ContextMenuSubContent>
          </ContextMenuSub>
          <ContextMenuCheckboxItem checked={starred} onCheckedChange={setStarred}>Starred</ContextMenuCheckboxItem>
          <ContextMenuSeparator />
          <ContextMenuItem onSelect={() => toast.success('Link copied')}><LinkIcon /> Copy link</ContextMenuItem>
          <ContextMenuItem><DownloadIcon /> Download</ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuItem destructive><TrashIcon /> Delete <ContextMenuShortcut>⌫</ContextMenuShortcut></ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
  );
}
```

## Without React

- HTML and htmx: `<bef-context-menu>`, `<bef-context-menu-trigger>`, `<bef-context-menu-group>`, `<bef-context-menu-sub>`, `<bef-context-menu-content>`, `<bef-context-menu-item>`, `<bef-context-menu-checkbox-item>`, `<bef-context-menu-sub-trigger>`, `<bef-context-menu-sub-content>`, `<bef-context-menu-label>`, `<bef-context-menu-separator>`, `<bef-context-menu-shortcut>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/context-menu.json

Source: https://befui.vercel.app/r/context-menu.json (`files[0].content`).

# Menubar (`menubar`)

> Desktop-app style bar of menus (File, Edit, View) with shortcuts and checkable items.

Group: Navigation. See it work: https://befui.vercel.app/#/components/menubar

## When to use it

- Frame and navigation. Others for this job: `bottom-nav`, `dock`, `stretch-nav`, `tabs`, `breadcrumb`.

## Add it

```bash
npx github:RandomKid24/befui add menubar
```

```tsx
import { MenubarMenu, Menubar, MenubarTrigger, MenubarContent, MenubarItem, MenubarCheckboxItem, MenubarSeparator, MenubarShortcut } from '@/components/ui/menubar';
```

The file lands in `src/components/ui/menubar.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md). npm packages: `@radix-ui/react-menubar`.

## Props

### MenubarMenu

Takes Menu props from @radix-ui/react-menubar.

### Menubar
Desktop-app style bar of menus (File, Edit, View). Item styles match dropdown-menu.

- `value`: `string | undefined`
- `defaultValue`: `string | undefined`
- `onValueChange`: `{ bivarianceHack(value: string): void }['bivarianceHack'] | undefined`
- `loop`: `RovingFocusGroupProps['loop'] | undefined`
- `dir`: `RovingFocusGroupProps['dir'] | undefined`

Also takes <div> attributes.

### MenubarTrigger

Takes <button> attributes.

### MenubarContent

- `onDismiss`: `() => void`
- `disableOutsidePointerEvents`: `boolean`
- `disableOutsideScroll`: `boolean`. Whether scrolling outside the `MenuContent` should be prevented (default: `false`)
- `trapFocus`: `boolean`. Whether focus should be trapped within the `MenuContent` (default: false)
- `side`: `'top' | 'right' | 'bottom' | 'left'`
- `sideOffset`: `number`, default `8`
- `align`: `'start' | 'center' | 'end'`, default `'start'`
- `alignOffset`: `number`, default `-4`
- `loop`: `boolean`. Whether keyboard navigation should loop around

Also takes <div> attributes, the placing and dismiss props of its Radix part.

### MenubarItem

- `destructive`: `boolean`
- `disabled`: `boolean`
- `textValue`: `string`
- `onSelect`: `(event: Event) => void`

Also takes <div> attributes.

### MenubarCheckboxItem

- `disabled`: `boolean`
- `textValue`: `string`
- `onSelect`: `(event: Event) => void`
- `checked`: `boolean | 'indeterminate'`
- `onCheckedChange`: `(checked: boolean) => void`

Also takes <div> attributes.

### MenubarSeparator

Takes <div> attributes.

### MenubarShortcut

Takes <span> attributes.

## Example

```tsx
import * as React from 'react';
import { Menubar, MenubarCheckboxItem, MenubarContent, MenubarItem, MenubarMenu, MenubarSeparator, MenubarShortcut, MenubarTrigger } from '@/components/ui/menubar';

export default function MenubarDemo() {
  const [grid, setGrid] = React.useState(true);
  const [autosave, setAutosave] = React.useState(false);
  return (
    <div className="flex min-h-64 w-full justify-center">
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>File</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>New file <MenubarShortcut>⌘N</MenubarShortcut></MenubarItem>
            <MenubarItem>Open <MenubarShortcut>⌘O</MenubarShortcut></MenubarItem>
            <MenubarSeparator />
            <MenubarCheckboxItem checked={autosave} onCheckedChange={setAutosave}>Autosave</MenubarCheckboxItem>
            <MenubarSeparator />
            <MenubarItem destructive>Delete project</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>Edit</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>Undo <MenubarShortcut>⌘Z</MenubarShortcut></MenubarItem>
            <MenubarItem>Redo <MenubarShortcut>⇧⌘Z</MenubarShortcut></MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>View</MenubarTrigger>
          <MenubarContent>
            <MenubarCheckboxItem checked={grid} onCheckedChange={setGrid}>Show grid</MenubarCheckboxItem>
            <MenubarItem>Zoom in <MenubarShortcut>⌘+</MenubarShortcut></MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-menubar-menu>`, `<bef-menubar>`, `<bef-menubar-trigger>`, `<bef-menubar-content>`, `<bef-menubar-item>`, `<bef-menubar-checkbox-item>`, `<bef-menubar-separator>`, `<bef-menubar-shortcut>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/menubar.json

Source: https://befui.vercel.app/r/menubar.json (`files[0].content`).

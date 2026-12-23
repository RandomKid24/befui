# Dropdown menu (`dropdown-menu`)

> Action menu with checkbox items, shortcuts and destructive items.

Group: Overlays. See it work: https://befui.vercel.app/#/components/dropdown-menu

## When to use it

- Ask, explain, show on top. Others for this job: `context-menu` (right click), `image-viewer`, `shortcuts-dialog` (opens on ?), `dialog` (also Sheet, a side panel), `alert-dialog` (before something destructive).

## Add it

```bash
npx github:RandomKid24/befui add dropdown-menu
```

```tsx
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuGroup, DropdownMenuContent, DropdownMenuItem, DropdownMenuCheckboxItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuShortcut } from '@/components/ui/dropdown-menu';
```

The file lands in `src/components/ui/dropdown-menu.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md). npm packages: `@radix-ui/react-dropdown-menu`.

## Props

### DropdownMenu

- `children`: `React.ReactNode`
- `dir`: `'ltr' | 'rtl'`
- `open`: `boolean`
- `defaultOpen`: `boolean`
- `onOpenChange`: `(open: boolean) => void`
- `modal`: `boolean`

### DropdownMenuTrigger

Takes <button> attributes.

### DropdownMenuGroup

Takes <div> attributes.

### DropdownMenuContent

- `onDismiss`: `() => void`
- `disableOutsidePointerEvents`: `boolean`
- `disableOutsideScroll`: `boolean`. Whether scrolling outside the `MenuContent` should be prevented (default: `false`)
- `trapFocus`: `boolean`. Whether focus should be trapped within the `MenuContent` (default: false)
- `side`: `'top' | 'right' | 'bottom' | 'left'`
- `sideOffset`: `number`, default `6`
- `align`: `'start' | 'center' | 'end'`
- `alignOffset`: `number`
- `loop`: `boolean`. Whether keyboard navigation should loop around

Also takes <div> attributes, the placing and dismiss props of its Radix part.

### DropdownMenuItem

- `destructive`: `boolean`
- `disabled`: `boolean`
- `textValue`: `string`
- `onSelect`: `(event: Event) => void`

Also takes <div> attributes.

### DropdownMenuCheckboxItem

- `disabled`: `boolean`
- `textValue`: `string`
- `onSelect`: `(event: Event) => void`
- `checked`: `boolean | 'indeterminate'`
- `onCheckedChange`: `(checked: boolean) => void`

Also takes <div> attributes.

### DropdownMenuLabel

Takes <div> attributes.

### DropdownMenuSeparator

Takes <div> attributes.

### DropdownMenuShortcut

Takes <span> attributes.

## Example

```tsx
import * as React from 'react';
import { CreditCardIcon, LogOutIcon, MoreIcon, SettingsIcon, UserIcon } from '@/components/ui/icons';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

export default function DropdownMenuDemo() {
  const [compact, setCompact] = React.useState(true);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          Account <MoreIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="start">
        <DropdownMenuLabel>aarav@company.com</DropdownMenuLabel>
        <DropdownMenuItem><UserIcon /> Profile <DropdownMenuShortcut>P</DropdownMenuShortcut></DropdownMenuItem>
        <DropdownMenuItem><CreditCardIcon /> Billing</DropdownMenuItem>
        <DropdownMenuItem><SettingsIcon /> Settings <DropdownMenuShortcut>,</DropdownMenuShortcut></DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem checked={compact} onCheckedChange={setCompact}>Compact rows</DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem destructive><LogOutIcon /> Sign out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```

## Without React

- HTML and htmx: `<bef-dropdown-menu>`, `<bef-dropdown-menu-trigger>`, `<bef-dropdown-menu-group>`, `<bef-dropdown-menu-content>`, `<bef-dropdown-menu-item>`, `<bef-dropdown-menu-checkbox-item>`, `<bef-dropdown-menu-label>`, `<bef-dropdown-menu-separator>`, `<bef-dropdown-menu-shortcut>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/dropdown-menu.json
- Flutter: `BefMenuItem`, `BefMenuLabel`, `BefMenuSeparator`, `BefMenuCheckboxItem`, `BefDropdownMenu`, added with `npx github:RandomKid24/befui add dropdown-menu --flutter`

Source: https://befui.vercel.app/r/dropdown-menu.json (`files[0].content`).

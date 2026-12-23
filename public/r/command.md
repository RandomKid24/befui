# Command palette (`command`)

> Searchable palette on cmdk. Bind it to Ctrl or Cmd K.

Group: Overlays. See it work: https://befui.vercel.app/#/components/command

## When to use it

- Search, filter, keep a view (the Ctrl K palette). Others for this job: `filter-bar` (chips you add and remove), `filter-builder` (field, operator and value rows), `histogram-range` (a range filter that shows what it hides), `search-bar` (live results and recent searches), `search-input`.

## Add it

```bash
npx github:RandomKid24/befui add command
```

```tsx
import { Command, CommandDialog, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem } from '@/components/ui/command';
```

The file lands in `src/components/ui/command.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md). npm packages: `@radix-ui/react-dialog`, `cmdk`.

## Props

### Command

Takes Cmdk props from cmdk.

### CommandDialog
Modal command palette. Control `open` yourself (usually bound to Cmd/Ctrl+K).

- `open` (required): `boolean`
- `onOpenChange` (required): `(open: boolean) => void`
- `children` (required): `React.ReactNode`
- `label`: `string`, default `'Command palette'`

### CommandInput

Takes Input props from cmdk.

### CommandList

Takes List props from cmdk.

### CommandEmpty

Takes Empty props from cmdk.

### CommandGroup

Takes Group props from cmdk.

### CommandItem

Takes Item props from cmdk.

## Example

```tsx
import * as React from 'react';
import { CalendarIcon, FileIcon, UsersIcon } from '@/components/ui/icons';
import { Button } from '@/components/ui/button';
import { Kbd } from '@/components/ui/kbd';
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';

export default function CommandDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Open palette <Kbd>⌘K</Kbd>
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>No results.</CommandEmpty>
          <CommandGroup heading="People">
            <CommandItem onSelect={() => setOpen(false)}><UsersIcon /> Employee directory</CommandItem>
            <CommandItem onSelect={() => setOpen(false)}><CalendarIcon /> Leave calendar</CommandItem>
          </CommandGroup>
          <CommandGroup heading="Reports">
            <CommandItem onSelect={() => setOpen(false)}><FileIcon /> Payroll summary</CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}
```

## Without React

- HTML and htmx: `<bef-command>`, `<bef-command-dialog>`, `<bef-command-input>`, `<bef-command-list>`, `<bef-command-empty>`, `<bef-command-group>`, `<bef-command-item>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/command.json

Source: https://befui.vercel.app/r/command.json (`files[0].content`).

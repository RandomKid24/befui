# Shortcuts dialog (`shortcuts-dialog`)

> Keyboard cheat sheet that opens on ? and shows grouped shortcuts as keycaps.

Group: Overlays. See it work: https://befui.vercel.app/#/components/shortcuts-dialog

## When to use it

- Ask, explain, show on top (opens on ?). Others for this job: `dialog` (also Sheet, a side panel), `alert-dialog` (before something destructive), `popconfirm` (small are-you-sure), `drawer` (follows the finger), `bottom-sheet` (mobile).

## Add it

```bash
npx github:RandomKid24/befui add shortcuts-dialog
```

```tsx
import { ShortcutsDialog } from '@/components/ui/shortcuts-dialog';
```

The file lands in `src/components/ui/shortcuts-dialog.tsx`. It comes with: [dialog](https://befui.vercel.app/r/dialog.md), [kbd](https://befui.vercel.app/r/kbd.md).

## Props

### ShortcutsDialog
Cheat sheet that opens when you press ? (anywhere outside a text field). Pass `open` and `onOpenChange` to control it yourself, for example from a Help menu. Keys are shown as keycaps; use '⌘', 'Ctrl', 'Shift' and so on.

- `groups` (required): `ShortcutGroup[]`
- `open`: `boolean`
- `onOpenChange`: `(open: boolean) => void`
- `hotkey`: `boolean`, default `true`

## Types

```ts
interface ShortcutGroup {
  title: string;
  items: { keys: string[]; label: string }[];
}
```

## Example

```tsx
import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Kbd } from '@/components/ui/kbd';
import { ShortcutsDialog } from '@/components/ui/shortcuts-dialog';

export default function ShortcutsDialogDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="grid justify-items-center gap-3">
      <Button variant="outline" onClick={() => setOpen(true)}>Keyboard shortcuts</Button>
      <p className="text-xs text-muted-foreground">or press <Kbd>?</Kbd></p>
      <ShortcutsDialog
        open={open}
        onOpenChange={setOpen}
        groups={[
          { title: 'General', items: [{ keys: ['Ctrl', 'K'], label: 'Command palette' }, { keys: ['?'], label: 'This help' }, { keys: ['Esc'], label: 'Close dialog' }] },
          { title: 'Navigation', items: [{ keys: ['G', 'H'], label: 'Go to home' }, { keys: ['G', 'R'], label: 'Go to reports' }, { keys: ['/'], label: 'Focus search' }] },
          { title: 'Tables', items: [{ keys: ['J'], label: 'Next row' }, { keys: ['K'], label: 'Previous row' }, { keys: ['Enter'], label: 'Open row' }] },
          { title: 'Editing', items: [{ keys: ['⌘', 'S'], label: 'Save' }, { keys: ['⌘', 'Z'], label: 'Undo' }, { keys: ['Shift', '⌘', 'Z'], label: 'Redo' }] },
        ]}
      />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-shortcuts-dialog>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/shortcuts-dialog.json

Source: https://befui.vercel.app/r/shortcuts-dialog.json (`files[0].content`).

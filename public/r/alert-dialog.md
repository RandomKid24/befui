# Alert dialog (`alert-dialog`)

> Confirm before something destructive. Cancel and confirm, controlled by you.

Group: Overlays. See it work: https://befui.vercel.app/#/components/alert-dialog

## When to use it

- Ask, explain, show on top (before something destructive). Others for this job: `popconfirm` (small are-you-sure), `drawer` (follows the finger), `bottom-sheet` (mobile), `popover`, `hover-card`.

## Add it

```bash
npx github:RandomKid24/befui add alert-dialog
```

```tsx
import { AlertDialog } from '@/components/ui/alert-dialog';
```

The file lands in `src/components/ui/alert-dialog.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [dialog](https://befui.vercel.app/r/dialog.md), [icons](https://befui.vercel.app/r/icons.md).

## Props

### AlertDialog
Confirm-before-you-do-it dialog. Controlled with `open`; `onConfirm` runs only on the confirm button.

- `open` (required): `boolean`
- `onOpenChange` (required): `(open: boolean) => void`
- `title` (required): `string`
- `description`: `string`
- `confirmLabel`: `string`, default `'Confirm'`
- `cancelLabel`: `string`, default `'Cancel'`
- `destructive`: `boolean`
- `onConfirm` (required): `() => void`

## Example

```tsx
import * as React from 'react';
import { AlertDialog } from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { TrashIcon } from '@/components/ui/icons';
import { toast } from '@/components/ui/toast';

export default function AlertDialogDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button variant="destructive" onClick={() => setOpen(true)}><TrashIcon /> Delete employee</Button>
      <AlertDialog
        open={open}
        onOpenChange={setOpen}
        destructive
        title="Delete this employee?"
        description="Their records are removed from payroll and cannot be recovered."
        confirmLabel="Delete"
        onConfirm={() => toast.success('Employee deleted')}
      />
    </>
  );
}
```

## Without React

- HTML and htmx: `<bef-alert-dialog>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/alert-dialog.json
- Flutter: `BefAlertDialog`, added with `npx github:RandomKid24/befui add alert-dialog --flutter`

Source: https://befui.vercel.app/r/alert-dialog.json (`files[0].content`).

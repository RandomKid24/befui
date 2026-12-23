# Dialog and Sheet (`dialog`)

> Centered modal and edge-docked sheet on Radix Dialog.

Group: Overlays. See it work: https://befui.vercel.app/#/components/dialog

## When to use it

- Ask, explain, show on top (also Sheet, a side panel). Others for this job: `alert-dialog` (before something destructive), `popconfirm` (small are-you-sure), `drawer` (follows the finger), `bottom-sheet` (mobile), `popover`.

## Add it

```bash
npx github:RandomKid24/befui add dialog
```

```tsx
import { Dialog, DialogTrigger, DialogClose, DialogContent, SheetContent, DialogHeader, DialogFooter, DialogTitle, DialogDescription, Sheet, SheetTrigger, SheetClose, SheetHeader, SheetFooter, SheetTitle, SheetDescription } from '@/components/ui/dialog';
```

The file lands in `src/components/ui/dialog.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md). npm packages: `@radix-ui/react-dialog`.

## Props

### Dialog

- `children`: `React.ReactNode`
- `open`: `boolean`
- `defaultOpen`: `boolean`
- `onOpenChange`: `(open: boolean) => void`
- `modal`: `boolean`

### DialogTrigger

Takes <button> attributes.

### DialogClose

Takes <button> attributes.

### DialogContent

Takes <div> attributes, the placing and dismiss props of its Radix part.

### SheetContent

- `side`: `'right' | 'left'`, default `'right'`

Also takes <div> attributes, the placing and dismiss props of its Radix part.

### DialogHeader

Takes <div> attributes.

### DialogFooter

Takes <div> attributes.

### DialogTitle

Takes <h2> attributes.

### DialogDescription

Takes <p> attributes.

### Sheet

- `children`: `React.ReactNode`
- `open`: `boolean`
- `defaultOpen`: `boolean`
- `onOpenChange`: `(open: boolean) => void`
- `modal`: `boolean`

### SheetTrigger

Takes <button> attributes.

### SheetClose

Takes <button> attributes.

### SheetHeader

Takes <div> attributes.

### SheetFooter

Takes <div> attributes.

### SheetTitle

Takes <h2> attributes.

### SheetDescription

Takes <p> attributes.

## Example

```tsx
import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/dialog';
import { Field } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

export default function DialogDemo() {
  return (
    <div className="flex flex-wrap gap-3">
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline">Open dialog</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject leave request</DialogTitle>
            <DialogDescription>The employee gets an email with your reason.</DialogDescription>
          </DialogHeader>
          <Field label="Reason" htmlFor="reason">
            <Input id="reason" placeholder="Team is short staffed that week" />
          </Field>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="ghost">Cancel</Button>
            </DialogClose>
            <Button variant="destructive">Reject</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline">Open sheet</Button>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Edit profile</SheetTitle>
            <SheetDescription>Slides in from the edge. Use for long forms.</SheetDescription>
          </SheetHeader>
          <Field label="Display name" htmlFor="dn">
            <Input id="dn" defaultValue="Aarav Mehta" />
          </Field>
        </SheetContent>
      </Sheet>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-dialog>`, `<bef-dialog-trigger>`, `<bef-dialog-close>`, `<bef-dialog-content>`, `<bef-sheet-content>`, `<bef-dialog-header>`, `<bef-dialog-footer>`, `<bef-dialog-title>`, `<bef-dialog-description>`, `<bef-sheet>`, `<bef-sheet-trigger>`, `<bef-sheet-close>`, `<bef-sheet-header>`, `<bef-sheet-footer>`, `<bef-sheet-title>`, `<bef-sheet-description>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/dialog.json
- Flutter: `BefDialog`, added with `npx github:RandomKid24/befui add dialog --flutter`

Source: https://befui.vercel.app/r/dialog.json (`files[0].content`).

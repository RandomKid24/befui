# Bottom sheet (`bottom-sheet`)

> Sheet that rises from the bottom, with a drag handle to dismiss. Radix Dialog underneath.

Group: Overlays. See it work: https://befui.vercel.app/#/components/bottom-sheet

## When to use it

- Ask, explain, show on top (mobile). Others for this job: `popover`, `hover-card`, `tooltip` (also InfoTip and TruncatedText), `dropdown-menu`, `context-menu` (right click).

## Add it

```bash
npx github:RandomKid24/befui add bottom-sheet
```

```tsx
import { BottomSheet } from '@/components/ui/bottom-sheet';
```

The file lands in `src/components/ui/bottom-sheet.tsx`. It comes with: [drawer](https://befui.vercel.app/r/drawer.md).

## Props

### BottomSheet
Mobile-style sheet that rises from the bottom. Drag the handle down to dismiss; Escape and the backdrop close it too. A bottom Drawer underneath, so it slides out as well as in and reverses smoothly if you close it mid-slide.

- `open` (required): `boolean`
- `onOpenChange` (required): `(open: boolean) => void`
- `title` (required): `string`
- `description`: `string`
- `children`: `React.ReactNode`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { Button } from '@/components/ui/button';
import { BottomSheet } from '@/components/ui/bottom-sheet';
import { toast } from '@/components/ui/toast';

const options = ['Casual leave', 'Sick leave', 'Earned leave', 'Work from home'];

export default function BottomSheetDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>Apply for leave</Button>
      <BottomSheet open={open} onOpenChange={setOpen} title="Apply for" description="Drag the handle down to dismiss.">
        <ul className="grid gap-1 pb-2">
          {options.map((o) => (
            <li key={o}><button type="button" onClick={() => { setOpen(false); toast.success('Selected', o); }} className="w-full rounded-lg px-3 py-3 text-left text-sm font-medium outline-none hover:bg-secondary focus-visible:bg-secondary">{o}</button></li>
          ))}
        </ul>
      </BottomSheet>
    </>
  );
}
```

## Without React

- HTML and htmx: `<bef-bottom-sheet>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/bottom-sheet.json
- Flutter: `BefBottomSheet`, added with `npx github:RandomKid24/befui add bottom-sheet --flutter`

Source: https://befui.vercel.app/r/bottom-sheet.json (`files[0].content`).

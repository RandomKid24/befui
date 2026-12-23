# Popconfirm (`popconfirm`)

> A small are-you-sure bubble anchored to the button that was pressed. Lighter than an alert dialog.

Group: Overlays. See it work: https://befui.vercel.app/#/components/popconfirm

## When to use it

- Ask, explain, show on top (small are-you-sure). Others for this job: `drawer` (follows the finger), `bottom-sheet` (mobile), `popover`, `hover-card`, `tooltip` (also InfoTip and TruncatedText).

## Add it

```bash
npx github:RandomKid24/befui add popconfirm
```

```tsx
import { Popconfirm } from '@/components/ui/popconfirm';
```

The file lands in `src/components/ui/popconfirm.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [popover](https://befui.vercel.app/r/popover.md).

## Props

### Popconfirm
A small "are you sure?" bubble anchored to the button that was pressed, lighter than an alert dialog. Wrap the trigger; `onConfirm` runs when the user agrees and the bubble closes. Use `destructive` for deletes.

- `title` (required): `string`
- `description`: `string`
- `confirmLabel`: `string`, default `'Confirm'`
- `cancelLabel`: `string`, default `'Cancel'`
- `destructive`: `boolean`
- `onConfirm` (required): `() => void`
- `children` (required): `React.ReactNode`

## Example

```tsx
import { Button } from '@/components/ui/button';
import { Popconfirm } from '@/components/ui/popconfirm';
import { toast } from '@/components/ui/toast';

export default function PopconfirmDemo() {
  return (
    <Popconfirm title="Delete this invoice?" description="This cannot be undone." confirmLabel="Delete" destructive onConfirm={() => toast.success('Invoice deleted')}>
      <Button variant="outline">Delete invoice</Button>
    </Popconfirm>
  );
}
```

## Without React

- HTML and htmx: `<bef-popconfirm>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/popconfirm.json

Source: https://befui.vercel.app/r/popconfirm.json (`files[0].content`).

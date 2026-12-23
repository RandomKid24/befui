# Popover (`popover`)

> Floating panel anchored to a trigger.

Group: Overlays. See it work: https://befui.vercel.app/#/components/popover

## When to use it

- Ask, explain, show on top. Others for this job: `hover-card`, `tooltip` (also InfoTip and TruncatedText), `dropdown-menu`, `context-menu` (right click), `image-viewer`.

## Add it

```bash
npx github:RandomKid24/befui add popover
```

```tsx
import { Popover, PopoverTrigger, PopoverAnchor, PopoverContent } from '@/components/ui/popover';
```

The file lands in `src/components/ui/popover.tsx`. npm packages: `@radix-ui/react-popover`.

## Props

### Popover

- `children`: `React.ReactNode`
- `open`: `boolean`
- `defaultOpen`: `boolean`
- `onOpenChange`: `(open: boolean) => void`
- `modal`: `boolean`

### PopoverTrigger

Takes <button> attributes.

### PopoverAnchor

Takes <div> attributes, the placing and dismiss props of its Radix part.

### PopoverContent

- `side`: `'top' | 'right' | 'bottom' | 'left'`
- `sideOffset`: `number`, default `8`
- `align`: `'start' | 'center' | 'end'`, default `'center'`
- `alignOffset`: `number`

Also takes <div> attributes, the placing and dismiss props of its Radix part.

## Example

```tsx
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Field } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

export default function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Quick add</Button>
      </PopoverTrigger>
      <PopoverContent className="grid gap-3">
        <p className="text-sm font-semibold">New lead</p>
        <Field label="Company" htmlFor="co"><Input id="co" placeholder="Acme Pvt Ltd" /></Field>
        <Button size="sm">Add lead</Button>
      </PopoverContent>
    </Popover>
  );
}
```

## Without React

- HTML and htmx: `<bef-popover>`, `<bef-popover-trigger>`, `<bef-popover-anchor>`, `<bef-popover-content>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/popover.json
- Flutter: `BefPopover`, added with `npx github:RandomKid24/befui add popover --flutter`

Source: https://befui.vercel.app/r/popover.json (`files[0].content`).

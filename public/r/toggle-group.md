# Toggle group (`toggle-group`)

> A row of toggles where one or several can be pressed, for formatting toolbars.

Group: Inputs. See it work: https://befui.vercel.app/#/components/toggle-group

## When to use it

- Pick a value. Others for this job: `button-group`, `slider`, `range-slider`, `transfer-list` (two lists), `color-picker`.

## Add it

```bash
npx github:RandomKid24/befui add toggle-group
```

```tsx
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
```

The file lands in `src/components/ui/toggle-group.tsx`. npm packages: `@radix-ui/react-toggle-group`.

## Props

### ToggleGroup
Row of toggle buttons. `type="multiple"` lets several be pressed at once (formatting toolbars); `type="single"` keeps one.

- `variant`: `'default' | 'outline'`, default `'default'`
- `size`: `'sm' | 'md' | 'icon'`, default `'md'`
- `disabled`: `boolean`. Whether the group is disabled from user interaction
- `rovingFocus`: `boolean`. Whether the group should maintain roving focus of its buttons
- `loop`: `boolean`
- `orientation`: `Orientation`
- `dir`: `'ltr' | 'rtl'`
- `value`: `string | string[]`. The controlled stateful value of the items that are pressed
- `defaultValue`: `string | string[]`. The value of the items that are pressed when initially rendered
- `onValueChange`: `(value: string) => void | (value: string[]) => void`. The callback that fires when the state of the toggle group changes
- `type` (required): `'single' | 'multiple'`

Also takes <div> attributes.

### ToggleGroupItem

- `value` (required): `string`. A string value for the toggle group item

Also takes <button> attributes.

## Example

```tsx
import * as React from 'react';
import { AlignCenterIcon, AlignLeftIcon, AlignRightIcon, BoldIcon, ItalicIcon, UnderlineIcon } from '@/components/ui/icons';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';

export default function ToggleGroupDemo() {
  const [format, setFormat] = React.useState<string[]>(['bold']);
  const [align, setAlign] = React.useState('left');
  return (
    <div className="flex flex-wrap items-center gap-6">
      <ToggleGroup type="multiple" variant="outline" size="icon" value={format} onValueChange={setFormat} aria-label="Text formatting">
        <ToggleGroupItem value="bold" aria-label="Bold"><BoldIcon /></ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label="Italic"><ItalicIcon /></ToggleGroupItem>
        <ToggleGroupItem value="underline" aria-label="Underline"><UnderlineIcon /></ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup type="single" size="icon" value={align} onValueChange={(v) => v && setAlign(v)} aria-label="Alignment">
        <ToggleGroupItem value="left" aria-label="Align left"><AlignLeftIcon /></ToggleGroupItem>
        <ToggleGroupItem value="center" aria-label="Align center"><AlignCenterIcon /></ToggleGroupItem>
        <ToggleGroupItem value="right" aria-label="Align right"><AlignRightIcon /></ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-toggle-group>`, `<bef-toggle-group-item>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/toggle-group.json
- Flutter: `BefToggleGroup`, `BefToggleGroupItem`, added with `npx github:RandomKid24/befui add toggle-group --flutter`

Source: https://befui.vercel.app/r/toggle-group.json (`files[0].content`).

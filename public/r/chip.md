# Chip (`chip`)

> Toggleable filter chips, single or multi select.

Group: Inputs. See it work: https://befui.vercel.app/#/components/chip

## When to use it

- Pick a value. Others for this job: `checkbox`, `switch`, `toggle`, `toggle-group`, `button-group`.

## Add it

```bash
npx github:RandomKid24/befui add chip
```

```tsx
import { Chip, ChipGroup } from '@/components/ui/chip';
```

The file lands in `src/components/ui/chip.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### Chip
Toggleable filter chip. Use `ChipGroup` for single or multi select.

- `selected`: `boolean`

Also takes <button> attributes.

### ChipGroup

- `options` (required): `string[]`
- `value` (required): `string[]`
- `onValueChange` (required): `(v: string[]) => void`
- `multiple`: `boolean`, default `true`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { ChipGroup } from '@/components/ui/chip';

export default function ChipDemo() {
  const [v, setV] = React.useState(['Engineering']);
  return <ChipGroup value={v} onValueChange={setV} options={['Engineering', 'Design', 'Sales', 'Finance', 'People Ops']} />;
}
```

## Without React

- HTML and htmx: `<bef-chip>`, `<bef-chip-group>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/chip.json
- Flutter: `BefChip`, `BefChipGroup`, added with `npx github:RandomKid24/befui add chip --flutter`

Source: https://befui.vercel.app/r/chip.json (`files[0].content`).

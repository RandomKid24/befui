# Toggle (`toggle`)

> Two-state button for favourite, bold or mute. Announces its state to screen readers.

Group: Inputs. See it work: https://befui.vercel.app/#/components/toggle

## When to use it

- Pick a value. Others for this job: `toggle-group`, `button-group`, `slider`, `range-slider`, `transfer-list` (two lists).

## Add it

```bash
npx github:RandomKid24/befui add toggle
```

```tsx
import { Toggle } from '@/components/ui/toggle';
```

The file lands in `src/components/ui/toggle.tsx`.

## Props

### Toggle
Two-state button for bold, favourite, mute and similar. Announces its state with aria-pressed.

- `variant`: `'default' | 'outline'`, default `'default'`
- `size`: `'sm' | 'md' | 'icon'`, default `'md'`
- `pressed` (required): `boolean`
- `onPressedChange` (required): `(pressed: boolean) => void`

Also takes <button> attributes without onChange.

## Example

```tsx
import * as React from 'react';
import { BookmarkIcon, HeartIcon, StarIcon } from '@/components/ui/icons';
import { Toggle } from '@/components/ui/toggle';

export default function ToggleDemo() {
  const [a, setA] = React.useState(true);
  const [b, setB] = React.useState(false);
  const [c, setC] = React.useState(false);
  return (
    <div className="flex items-center gap-2">
      <Toggle pressed={a} onPressedChange={setA} size="icon" aria-label="Favourite"><HeartIcon className={a ? 'fill-current' : ''} /></Toggle>
      <Toggle variant="outline" pressed={b} onPressedChange={setB} size="icon" aria-label="Star"><StarIcon className={b ? 'fill-current' : ''} /></Toggle>
      <Toggle variant="outline" pressed={c} onPressedChange={setC}><BookmarkIcon className={c ? 'fill-current' : ''} /> Save</Toggle>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-toggle>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/toggle.json
- Flutter: `BefToggle`, added with `npx github:RandomKid24/befui add toggle --flutter`

Source: https://befui.vercel.app/r/toggle.json (`files[0].content`).

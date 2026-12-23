# Shortcut recorder (`shortcut-recorder`)

> A field that records a keyboard shortcut as keycaps: press the keys, Esc cancels, Backspace clears. Saved as Mod+Shift+K so it works on Mac and Windows.

Group: Inputs. See it work: https://befui.vercel.app/#/components/shortcut-recorder

## When to use it

- Type something. Others for this job: `signature-field`, `signature-pad`, `label` (Field: label, hint and error), `input`, `autosize-textarea`.

## Add it

```bash
npx github:RandomKid24/befui add shortcut-recorder
```

```tsx
import { ShortcutRecorder } from '@/components/ui/shortcut-recorder';
```

The file lands in `src/components/ui/shortcut-recorder.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md), [kbd](https://befui.vercel.app/r/kbd.md).

## Props

### ShortcutRecorder
A field that records a keyboard shortcut: focus it, press the keys you want, and it shows them as keycaps. Esc cancels, Backspace clears. `value` looks like `Mod+Shift+K` (Mod is Cmd on Mac, Ctrl elsewhere), so you can save it and match it the same everywhere. `requireModifier` (on by default) refuses bare letters so typing is never hijacked.

- `value`: `string`
- `onChange`: `(v: string | undefined) => void`
- `requireModifier`: `boolean`, default `true`
- `placeholder`: `string`, default `'Click, then press keys'`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { ShortcutRecorder } from '@/components/ui/shortcut-recorder';

export default function ShortcutRecorderDemo() {
  const [combo, setCombo] = React.useState<string | undefined>('Mod+K');
  return <ShortcutRecorder value={combo} onChange={setCombo} />;
}
```

## Without React

- HTML and htmx: `<bef-shortcut-recorder>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/shortcut-recorder.json

Source: https://befui.vercel.app/r/shortcut-recorder.json (`files[0].content`).

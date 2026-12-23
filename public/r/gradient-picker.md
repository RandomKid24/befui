# Gradient picker (`gradient-picker`)

> Edit a linear gradient: colours, positions, angle, two to five stops, live preview and CSS to copy.

Group: Inputs. See it work: https://befui.vercel.app/#/components/gradient-picker

## When to use it

- Pick a value. Others for this job: `rating`, `model-picker`, `select`, `combobox` (searchable, one or many), `autocomplete` (suggests as you type).

## Add it

```bash
npx github:RandomKid24/befui add gradient-picker
```

```tsx
import { GradientPicker, gradientCss } from '@/components/ui/gradient-picker';
```

The file lands in `src/components/ui/gradient-picker.tsx`. It comes with: [copy-button](https://befui.vercel.app/r/copy-button.md).

## Props

### GradientPicker
Edit a linear gradient: pick each colour, move its position, set the angle, add or remove stops (two to five). Shows a live preview and the CSS to copy. Controlled: `value` is the stops, `angle` the direction in degrees.

- `stops` (required): `GradientStop[]`
- `angle` (required): `number`
- `onChange` (required): `(stops: GradientStop[], angle: number) => void`
- `className`: `string`

## Types

```ts
interface GradientStop {
  color: string;
  /** Position along the gradient, 0 to 100. */
  at: number;
}
```

## Functions

- `gradientCss(stops: GradientStop[], angle: number)`: Turns stops and an angle into a CSS value you can paste into `background`.

## Example

```tsx
import * as React from 'react';
import { GradientPicker, type GradientStop } from '@/components/ui/gradient-picker';

export default function GradientPickerDemo() {
  const [stops, setStops] = React.useState<GradientStop[]>([{ color: '#6366f1', at: 0 }, { color: '#ec4899', at: 100 }]);
  const [angle, setAngle] = React.useState(135);
  return <GradientPicker stops={stops} angle={angle} onChange={(s, a) => { setStops(s); setAngle(a); }} />;
}
```

## Without React

- HTML and htmx: `<bef-gradient-picker>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/gradient-picker.json

Source: https://befui.vercel.app/r/gradient-picker.json (`files[0].content`).

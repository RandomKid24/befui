# Number stepper (`number-stepper`)

> Number field with plus and minus buttons and arrow keys.

Group: Inputs. See it work: https://befui.vercel.app/#/components/number-stepper

## When to use it

- Type something. Others for this job: `phone-input`, `password-input`, `otp-input`, `tag-input`, `mention-input`.

## Add it

```bash
npx github:RandomKid24/befui add number-stepper
```

```tsx
import { NumberStepper } from '@/components/ui/number-stepper';
```

The file lands in `src/components/ui/number-stepper.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### NumberStepper
Number field with minus and plus buttons. Holds the value inside min and max.

- `value` (required): `number`
- `onValueChange` (required): `(v: number) => void`
- `min`: `number`, default `0`
- `max`: `number`, default `99`
- `step`: `number`, default `1`
- `className`: `string`
- `invalid`: `boolean`
- `label`: `string`, default `'Value'`. Says what is counted, for screen readers. Needed when a page has more than one

## Example

```tsx
import * as React from 'react';
import { NumberStepper } from '@/components/ui/number-stepper';

export default function NumberStepperDemo() {
  const [v, setV] = React.useState(2);
  return <NumberStepper value={v} onValueChange={setV} min={1} max={10} />;
}
```

## Without React

- HTML and htmx: `<bef-number-stepper>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/number-stepper.json
- Flutter: `BefNumberStepper`, added with `npx github:RandomKid24/befui add number-stepper --flutter`

Source: https://befui.vercel.app/r/number-stepper.json (`files[0].content`).

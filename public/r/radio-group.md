# Radio group (`radio-group`)

> Native radios as selectable cards with descriptions.

Group: Inputs. See it work: https://befui.vercel.app/#/components/radio-group

## When to use it

- Pick a value. Others for this job: `segmented` (2 to 5 views), `chip`, `checkbox`, `switch`, `toggle`.

## Add it

```bash
npx github:RandomKid24/befui add radio-group
```

```tsx
import { RadioGroup } from '@/components/ui/radio-group';
```

The file lands in `src/components/ui/radio-group.tsx`.

## Props

### RadioGroup
Native radios styled as selectable cards. Arrow keys and form posting work for free.

- `name` (required): `string`
- `options` (required): `RadioOption[]`
- `value` (required): `string`
- `onValueChange` (required): `(v: string) => void`
- `className`: `string`

## Types

```ts
interface RadioOption {
  value: string;
  label: React.ReactNode;
  description?: React.ReactNode;
  disabled?: boolean;
}
```

## Example

```tsx
import * as React from 'react';
import { RadioGroup } from '@/components/ui/radio-group';

export default function RadioGroupDemo() {
  const [v, setV] = React.useState('growth');
  return (
    <RadioGroup
      name="plan"
      className="w-full max-w-sm"
      value={v}
      onValueChange={setV}
      options={[
        { value: 'starter', label: 'Starter', description: 'Up to 25 employees' },
        { value: 'growth', label: 'Growth', description: 'Payroll and attendance included' },
        { value: 'enterprise', label: 'Enterprise', description: 'SSO and audit logs', disabled: true },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-radio-group>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/radio-group.json
- Flutter: `BefRadioOption`, `BefRadioGroup`, added with `npx github:RandomKid24/befui add radio-group --flutter`

Source: https://befui.vercel.app/r/radio-group.json (`files[0].content`).

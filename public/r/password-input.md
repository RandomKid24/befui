# Password input (`password-input`)

> Show and hide toggle with an optional strength meter.

Group: Inputs. See it work: https://befui.vercel.app/#/components/password-input

## When to use it

- Type something. Others for this job: `otp-input`, `tag-input`, `mention-input`, `inline-edit`, `rich-text-editor`.

## Add it

```bash
npx github:RandomKid24/befui add password-input
```

```tsx
import { PasswordInput, passwordScore } from '@/components/ui/password-input';
```

The file lands in `src/components/ui/password-input.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md), [input](https://befui.vercel.app/r/input.md).

## Props

### PasswordInput
Input with a show/hide toggle and an optional strength meter.

- `meter`: `boolean`

Also takes <input> attributes without type.

## Functions

- `passwordScore(v: string)`: Score 0 to 4 from length and character mix. A hint for the user, not a security check.

## Example

```tsx
import * as React from 'react';
import { PasswordInput } from '@/components/ui/password-input';

export default function PasswordInputDemo() {
  const [v, setV] = React.useState('');
  return <PasswordInput meter className="w-72" placeholder="Choose a password" value={v} onChange={(e) => setV(e.target.value)} />;
}
```

## Without React

- HTML and htmx: `<bef-password-input>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/password-input.json
- Flutter: `BefPasswordInput`, added with `npx github:RandomKid24/befui add password-input --flutter`

Source: https://befui.vercel.app/r/password-input.json (`files[0].content`).

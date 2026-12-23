# Phone input (`phone-input`)

> Phone field with a country picker. Groups digits as you type and hands back the E.164 number and whether it is complete.

Group: Inputs. See it work: https://befui.vercel.app/#/components/phone-input

## When to use it

- Type something. Others for this job: `password-input`, `otp-input`, `tag-input`, `mention-input`, `inline-edit`.

## Add it

```bash
npx github:RandomKid24/befui add phone-input
```

```tsx
import { COUNTRIES, PhoneInput } from '@/components/ui/phone-input';
```

The file lands in `src/components/ui/phone-input.tsx`.

## Props

### PhoneInput
Phone field with a country picker. Gives you the E.164 number and whether it is complete. Pass `countries` to trim or extend the list.

- `value`: `PhoneValue`
- `onValueChange`: `(v: PhoneValue) => void`
- `defaultCountry`: `string`, default `'IN'`
- `countries`: `Country[]`, default `COUNTRIES`
- `invalid`: `boolean`
- `className`: `string`
- `disabled`: `boolean`
- `id`: `string`

## Types

```ts
interface PhoneValue {
  country: string;
  /** Digits only, without the country code. */
  national: string;
  /** International format, like +919876543210. Empty until a number is typed. */
  e164: string;
  /** True once the national number has the length the country expects. */
  valid: boolean;
}

interface Country { code: string; name: string; dial: string; flag: string; /** Digits in a national number, used to group and to validate. */ digits: number }
```

## Example

```tsx
import * as React from 'react';
import { PhoneInput, type PhoneValue } from '@/components/ui/phone-input';
import { Field } from '@/components/ui/label';

export default function PhoneInputDemo() {
  const [v, setV] = React.useState<PhoneValue>();
  const bad = !!v?.national && !v.valid;
  return (
    <div className="w-full max-w-sm">
      <Field label="Mobile number" htmlFor="phone" error={bad ? 'Number looks incomplete.' : undefined} hint={v?.valid ? `Saved as ${v.e164}` : 'We only use this for sign-in codes.'}>
        <PhoneInput id="phone" value={v} onValueChange={setV} invalid={bad} />
      </Field>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-countries>`, `<bef-phone-input>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/phone-input.json
- Flutter: `BefCountry`, `BefPhoneValue`, `BefPhoneInput`, added with `npx github:RandomKid24/befui add phone-input --flutter`

Source: https://befui.vercel.app/r/phone-input.json (`files[0].content`).

# OTP input (`otp-input`)

> Code boxes with paste, backspace, arrow keys and autofill. Digits land as you type, ripple while the code is checked, turn green on success and shake on error.

Group: Inputs. See it work: https://befui.vercel.app/#/components/otp-input

## When to use it

- Type something. Others for this job: `tag-input`, `mention-input`, `inline-edit`, `rich-text-editor`, `coupon-input`.

## Add it

```bash
npx github:RandomKid24/befui add otp-input
```

```tsx
import { OtpInput } from '@/components/ui/otp-input';
```

The file lands in `src/components/ui/otp-input.tsx`.

## Props

### OtpInput
One-time code input. Supports paste, backspace and arrow navigation. Calls onComplete when full.

- `length`: `number`, default `6`
- `value` (required): `string`
- `onChange` (required): `(v: string) => void`
- `onComplete`: `(v: string) => void`
- `invalid`: `boolean`
- `success`: `boolean`. The code was accepted: the boxes turn green one after another
- `verifying`: `boolean`. The code is being checked: a ripple runs along the boxes and they stop taking input
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { OtpInput } from '@/components/ui/otp-input';
import { toast } from '@/components/ui/toast';

export default function OtpInputDemo() {
  const [v, setV] = React.useState('');
  const [bad, setBad] = React.useState(false);
  const [ok, setOk] = React.useState(false);
  const [checking, setChecking] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  React.useEffect(() => () => clearTimeout(timer.current), []);
  const check = (code: string) => {
    setChecking(true);
    // stands in for your API call
    timer.current = setTimeout(() => {
      setChecking(false);
      if (code === '123456') { setOk(true); toast.success('Verified'); }
      else { setBad(true); timer.current = setTimeout(() => setV(''), 500); }
    }, 1200);
  };
  return (
    <div className="grid justify-items-center gap-3">
      <OtpInput
        value={v}
        invalid={bad}
        success={ok}
        verifying={checking}
        onChange={(x) => { setV(x); setBad(false); setOk(false); }}
        onComplete={check}
      />
      <p className="text-xs text-muted-foreground">Try 123456, or paste any code.</p>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-otp-input>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/otp-input.json
- Flutter: `BefOtpInput`, added with `npx github:RandomKid24/befui add otp-input --flutter`

Source: https://befui.vercel.app/r/otp-input.json (`files[0].content`).

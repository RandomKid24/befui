# OTP verify (`block:otp-verify`)

> Six-digit code entry with a resend countdown, an error state and a success screen.

A whole screen, Sign in. See it work: https://befui.vercel.app/#/blocks/otp-verify

## When to use it

- Sign in and first run. Others for this job: `block:reset-password`, `block:onboarding-wizard`, `block:sign-in`, `block:sign-up`.

## Add it

```bash
npx github:RandomKid24/befui add block:otp-verify
```

```tsx
import OtpVerify from '@/blocks/otp-verify';

<OtpVerify />
```

The file lands in `src/blocks/otp-verify.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [card](https://befui.vercel.app/r/card.md), [icons](https://befui.vercel.app/r/icons.md), [otp-input](https://befui.vercel.app/r/otp-input.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-otp-verify.json (`files[0].content`).

# Reset password (`block:reset-password`)

> Four steps: ask for email, check your inbox with a resend timer, choose a new password, done.

A whole screen, Sign in. See it work: https://befui.vercel.app/#/blocks/reset-password

## When to use it

- Sign in and first run. Others for this job: `block:onboarding-wizard`, `block:sign-in`, `block:sign-up`, `block:otp-verify`.

## Add it

```bash
npx github:RandomKid24/befui add block:reset-password
```

```tsx
import ResetPassword from '@/blocks/reset-password';

<ResetPassword />
```

The file lands in `src/blocks/reset-password.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [card](https://befui.vercel.app/r/card.md), [icons](https://befui.vercel.app/r/icons.md), [input](https://befui.vercel.app/r/input.md), [label](https://befui.vercel.app/r/label.md), [password-input](https://befui.vercel.app/r/password-input.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-reset-password.json (`files[0].content`).

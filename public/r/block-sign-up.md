# Sign up (`block:sign-up`)

> Registration card with name, email, password strength meter, terms checkbox, validation and a check-your-inbox confirmation.

A whole screen, Sign in. See it work: https://befui.vercel.app/#/blocks/sign-up

## When to use it

- Sign in and first run. Others for this job: `block:otp-verify`, `block:reset-password`, `block:onboarding-wizard`, `block:sign-in`.

## Add it

```bash
npx github:RandomKid24/befui add block:sign-up
```

```tsx
import SignUp from '@/blocks/sign-up';

<SignUp />
```

The file lands in `src/blocks/sign-up.tsx`. It comes with: [brand-icons](https://befui.vercel.app/r/brand-icons.md), [button](https://befui.vercel.app/r/button.md), [card](https://befui.vercel.app/r/card.md), [checkbox](https://befui.vercel.app/r/checkbox.md), [icons](https://befui.vercel.app/r/icons.md), [input](https://befui.vercel.app/r/input.md), [label](https://befui.vercel.app/r/label.md), [password-input](https://befui.vercel.app/r/password-input.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-sign-up.json (`files[0].content`).

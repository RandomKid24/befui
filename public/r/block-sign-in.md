# Sign in (`block:sign-in`)

> Login card with validation, loading button and an error alert.

A whole screen, Sign in. See it work: https://befui.vercel.app/#/blocks/sign-in

## When to use it

- Sign in and first run. Others for this job: `block:sign-up`, `block:otp-verify`, `block:reset-password`, `block:onboarding-wizard`.

## Add it

```bash
npx github:RandomKid24/befui add block:sign-in
```

```tsx
import SignIn from '@/blocks/sign-in';

<SignIn />
```

The file lands in `src/blocks/sign-in.tsx`. It comes with: [alert](https://befui.vercel.app/r/alert.md), [brand-icons](https://befui.vercel.app/r/brand-icons.md), [button](https://befui.vercel.app/r/button.md), [card](https://befui.vercel.app/r/card.md), [checkbox](https://befui.vercel.app/r/checkbox.md), [icons](https://befui.vercel.app/r/icons.md), [input](https://befui.vercel.app/r/input.md), [label](https://befui.vercel.app/r/label.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-sign-in.json (`files[0].content`).

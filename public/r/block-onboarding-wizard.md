# Onboarding wizard (`block:onboarding-wizard`)

> Four-step setup (profile, team, preferences, done) with a stepper, validation and values kept when you go back.

A whole screen, Account. See it work: https://befui.vercel.app/#/blocks/onboarding-wizard

## When to use it

- Sign in and first run. Others for this job: `block:sign-in`, `block:sign-up`, `block:otp-verify`, `block:reset-password`.

## Add it

```bash
npx github:RandomKid24/befui add block:onboarding-wizard
```

```tsx
import OnboardingWizard from '@/blocks/onboarding-wizard';

<OnboardingWizard />
```

The file lands in `src/blocks/onboarding-wizard.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [card](https://befui.vercel.app/r/card.md), [icons](https://befui.vercel.app/r/icons.md), [input](https://befui.vercel.app/r/input.md), [label](https://befui.vercel.app/r/label.md), [segmented](https://befui.vercel.app/r/segmented.md), [stepper](https://befui.vercel.app/r/stepper.md), [switch](https://befui.vercel.app/r/switch.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-onboarding-wizard.json (`files[0].content`).

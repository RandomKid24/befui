# Wellbeing desk (`block:wellbeing-desk`)

> A health dashboard with a floating top menu: heart rate, water, medicines, weekly steps and a 30-day habit.

A whole screen, Home and health. See it work: https://befui.vercel.app/#/dashboards/wellbeing-desk

## When to use it

- Home and health. Others for this job: `block:vitals-hub`, `block:energy-day`, `block:home-desk`.

## Add it

```bash
npx github:RandomKid24/befui add block:wellbeing-desk
```

```tsx
import WellbeingDesk from '@/blocks/wellbeing-desk';

<WellbeingDesk />
```

The file lands in `src/blocks/wellbeing-desk.tsx`. It comes with: [challenge-tracker](https://befui.vercel.app/r/challenge-tracker.md), [checkbox](https://befui.vercel.app/r/checkbox.md), [desk-kit](https://befui.vercel.app/r/desk-kit.md), [floating-shell](https://befui.vercel.app/r/floating-shell.md), [health-vitals](https://befui.vercel.app/r/health-vitals.md), [icons](https://befui.vercel.app/r/icons.md), [reveal](https://befui.vercel.app/r/reveal.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-wellbeing-desk.json (`files[0].content`).

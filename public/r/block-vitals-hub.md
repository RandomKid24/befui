# Vitals hub (`block:vitals-hub`)

> A personal health hub with no sidebar: soft floating tiles, activity rings you can pick, sleep and water you can edit, and a dock that switches Today, Week and Month.

A whole screen, Home and health. See it work: https://befui.vercel.app/#/dashboards/vitals-hub

## When to use it

- Home and health. Others for this job: `block:energy-day`, `block:home-desk`, `block:wellbeing-desk`.

## Add it

```bash
npx github:RandomKid24/befui add block:vitals-hub
```

```tsx
import VitalsHub from '@/blocks/vitals-hub';

<VitalsHub />
```

The file lands in `src/blocks/vitals-hub.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-vitals-hub.json (`files[0].content`).

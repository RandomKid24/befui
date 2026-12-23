# Energy day (`block:energy-day`)

> A solar home drawn as a 24-hour clock. Turn the hand to read any half hour by source, move appliances to other times, and the cost, the battery and the clock are worked out again.

A whole screen, Home and health. See it work: https://befui.vercel.app/#/dashboards/energy-day

## When to use it

- Home and health. Others for this job: `block:home-desk`, `block:wellbeing-desk`, `block:vitals-hub`.

## Add it

```bash
npx github:RandomKid24/befui add block:energy-day
```

```tsx
import EnergyDay from '@/blocks/energy-day';

<EnergyDay />
```

The file lands in `src/blocks/energy-day.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [slider](https://befui.vercel.app/r/slider.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-energy-day.json (`files[0].content`).

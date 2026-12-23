# Home control desk (`block:home-desk`)

> A smart home dashboard with a floating sidebar: devices by room, one-tap scenes, a cooling plan you paint, all off and weekly energy use.

A whole screen, Home and health. See it work: https://befui.vercel.app/#/dashboards/home-desk

## When to use it

- Home and health. Others for this job: `block:wellbeing-desk`, `block:vitals-hub`, `block:energy-day`.

## Add it

```bash
npx github:RandomKid24/befui add block:home-desk
```

```tsx
import HomeDesk from '@/blocks/home-desk';

<HomeDesk />
```

The file lands in `src/blocks/home-desk.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [desk-kit](https://befui.vercel.app/r/desk-kit.md), [floating-shell](https://befui.vercel.app/r/floating-shell.md), [icons](https://befui.vercel.app/r/icons.md), [paint-grid](https://befui.vercel.app/r/paint-grid.md), [reveal](https://befui.vercel.app/r/reveal.md), [smart-home-tiles](https://befui.vercel.app/r/smart-home-tiles.md), [toast](https://befui.vercel.app/r/toast.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-home-desk.json (`files[0].content`).

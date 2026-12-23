# Kitchen pass (`block:kitchen-pass`)

> A restaurant kitchen screen: paper orders hang on a rail with a running clock, dishes are crossed off as they are cooked, and a counter adds up what each station still has to make.

A whole screen, Operations. See it work: https://befui.vercel.app/#/dashboards/kitchen-pass

## When to use it

- Live operations. Others for this job: `block:ward-board` (beds on a plan), `block:bus-depot`, `block:tower-section`, `block:turbine-check`, `block:incident-room` (an outage played back).

## Add it

```bash
npx github:RandomKid24/befui add block:kitchen-pass
```

```tsx
import KitchenPass from '@/blocks/kitchen-pass';

<KitchenPass />
```

The file lands in `src/blocks/kitchen-pass.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [motion-hooks](https://befui.vercel.app/r/motion-hooks.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-kitchen-pass.json (`files[0].content`).

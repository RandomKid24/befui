# Bus depot (`block:bus-depot`)

> A night in an electric bus depot, drawn as ribbons of power from the grid to each bus. Change who charges first or the site limit and see which buses leave without enough.

A whole screen, Operations. See it work: https://befui.vercel.app/#/dashboards/bus-depot

## When to use it

- Live operations. Others for this job: `block:tower-section`, `block:turbine-check`, `block:incident-room` (an outage played back), `block:kitchen-pass`, `block:ward-board` (beds on a plan).

## Add it

```bash
npx github:RandomKid24/befui add block:bus-depot
```

```tsx
import BusDepot from '@/blocks/bus-depot';

<BusDepot />
```

The file lands in `src/blocks/bus-depot.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md), [segmented](https://befui.vercel.app/r/segmented.md), [slider](https://befui.vercel.app/r/slider.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

## Functions

- `charge(limit: number, rule: Rule)`: Shares the site's power out, one quarter hour at a time. By arrival, the first in takes what it can. By leaving time, whoever has the least time to spare goes first.
- `enough(rule: Rule)`: The smallest site limit, in steps of 10 kW, that gets every bus out on time.

Source: https://befui.vercel.app/r/block-bus-depot.json (`files[0].content`).

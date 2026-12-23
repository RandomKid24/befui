# Incident room (`block:incident-room`)

> An outage you can play back. One time cursor drives the service map, a strip of errors for each service and the log, so you see what broke first; roll it back and watch the services recover.

A whole screen, Operations. See it work: https://befui.vercel.app/#/dashboards/incident-room

## When to use it

- Live operations (an outage played back). Others for this job: `block:kitchen-pass`, `block:ward-board` (beds on a plan), `block:bus-depot`, `block:tower-section`, `block:turbine-check`.

## Add it

```bash
npx github:RandomKid24/befui add block:incident-room
```

```tsx
import IncidentRoom from '@/blocks/incident-room';

<IncidentRoom />
```

The file lands in `src/blocks/incident-room.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md), [input](https://befui.vercel.app/r/input.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-incident-room.json (`files[0].content`).

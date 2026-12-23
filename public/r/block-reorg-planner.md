# Reorg planner (`block:reorg-planner`)

> Try out a new company structure before you announce it. Drag teams in the tree and see department size against today, teams per lead, and a list of every change you can put back.

A whole screen, Teams. See it work: https://befui.vercel.app/dashboards/reorg-planner

## When to use it

- People and HR (try a new structure). Others for this job: `block:hr-overview` (start here: who is away, leave, papers), `block:people-wall` (the whole team as tiles), `block:hrms-overview`, `block:employee-directory`, `block:leave-approvals`.

## Add it

```bash
npx github:RandomKid24/befui add block:reorg-planner
```

```tsx
import ReorgPlanner from '@/blocks/reorg-planner';

<ReorgPlanner />
```

The file lands in `src/blocks/reorg-planner.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [hierarchy](https://befui.vercel.app/r/hierarchy.md), [segmented](https://befui.vercel.app/r/segmented.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-reorg-planner.json (`files[0].content`).

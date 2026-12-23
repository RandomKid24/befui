# Studio planner (`block:studio-planner`)

> A resource planner where the timeline is the interface: people down the side, twelve weeks across, bars you select and move, and overlap detection per person.

A whole screen, Teams. See it work: https://befui.vercel.app/#/dashboards/studio-planner

## When to use it

- Projects and tasks (people by weeks). Others for this job: `block:kanban-board-page`, `block:calendar-app`, `block:project-overview`, `block:task-desk`.

## Add it

```bash
npx github:RandomKid24/befui add block:studio-planner
```

```tsx
import StudioPlanner from '@/blocks/studio-planner';

<StudioPlanner />
```

The file lands in `src/blocks/studio-planner.tsx`. It comes with: [avatar](https://befui.vercel.app/r/avatar.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-studio-planner.json (`files[0].content`).

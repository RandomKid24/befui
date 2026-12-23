# Project overview (`block:project-overview`)

> Task management screen: a filled total tile, project analytics with hatched day bars, a reminder, team collaboration, a progress ring and a working time tracker.

A whole screen, Teams. See it work: https://befui.vercel.app/#/dashboards/project-overview

## When to use it

- Projects and tasks. Others for this job: `block:task-desk`, `block:studio-planner` (people by weeks), `block:kanban-board-page`, `block:calendar-app`.

## Add it

```bash
npx github:RandomKid24/befui add block:project-overview
```

```tsx
import ProjectOverview from '@/blocks/project-overview';

<ProjectOverview />
```

The file lands in `src/blocks/project-overview.tsx`. It comes with: [app-shell](https://befui.vercel.app/r/app-shell.md), [avatar](https://befui.vercel.app/r/avatar.md), [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md), [sidebar](https://befui.vercel.app/r/sidebar.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-project-overview.json (`files[0].content`).

# Task desk (`block:task-desk`)

> A personal task list: greeting, a summary strip, this-week and next-week projects whose status you cycle, a schedule you step through by day, and notes you tick off.

A whole screen, Teams. See it work: https://befui.vercel.app/#/dashboards/task-desk

## When to use it

- Projects and tasks. Others for this job: `block:studio-planner` (people by weeks), `block:kanban-board-page`, `block:calendar-app`, `block:project-overview`.

## Add it

```bash
npx github:RandomKid24/befui add block:task-desk
```

```tsx
import TaskDesk from '@/blocks/task-desk';

<TaskDesk />
```

The file lands in `src/blocks/task-desk.tsx`. It comes with: [app-shell](https://befui.vercel.app/r/app-shell.md), [avatar](https://befui.vercel.app/r/avatar.md), [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md), [segmented](https://befui.vercel.app/r/segmented.md), [sidebar](https://befui.vercel.app/r/sidebar.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-task-desk.json (`files[0].content`).

# Kanban board page (`block:kanban-board-page`)

> Full-page board with search, a priority filter, column totals and a dialog for each task. Drag a card or move it with Alt and the arrow keys.

A whole screen, App pages. See it work: https://befui.vercel.app/#/blocks/kanban-board-page

## When to use it

- Projects and tasks. Others for this job: `block:calendar-app`, `block:project-overview`, `block:task-desk`, `block:studio-planner` (people by weeks).

## Add it

```bash
npx github:RandomKid24/befui add block:kanban-board-page
```

```tsx
import KanbanBoardPage from '@/blocks/kanban-board-page';

<KanbanBoardPage />
```

The file lands in `src/blocks/kanban-board-page.tsx`. It comes with: [avatar](https://befui.vercel.app/r/avatar.md), [badge](https://befui.vercel.app/r/badge.md), [dialog](https://befui.vercel.app/r/dialog.md), [icons](https://befui.vercel.app/r/icons.md), [input](https://befui.vercel.app/r/input.md), [kanban](https://befui.vercel.app/r/kanban.md), [segmented](https://befui.vercel.app/r/segmented.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-kanban-board-page.json (`files[0].content`).

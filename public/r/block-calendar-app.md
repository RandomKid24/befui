# Calendar app (`block:calendar-app`)

> Month and week calendar where you click a day or press New event to add an event in a dialog.

A whole screen, App pages. See it work: https://befui.vercel.app/#/blocks/calendar-app

## When to use it

- Projects and tasks. Others for this job: `block:project-overview`, `block:task-desk`, `block:studio-planner` (people by weeks), `block:kanban-board-page`.

## Add it

```bash
npx github:RandomKid24/befui add block:calendar-app
```

```tsx
import CalendarApp from '@/blocks/calendar-app';

<CalendarApp />
```

The file lands in `src/blocks/calendar-app.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [dialog](https://befui.vercel.app/r/dialog.md), [event-calendar](https://befui.vercel.app/r/event-calendar.md), [icons](https://befui.vercel.app/r/icons.md), [input](https://befui.vercel.app/r/input.md), [label](https://befui.vercel.app/r/label.md), [segmented](https://befui.vercel.app/r/segmented.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-calendar-app.json (`files[0].content`).

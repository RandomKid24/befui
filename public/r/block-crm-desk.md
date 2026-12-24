# CRM desk (`block:crm-desk`)

> A sales dashboard with a floating sidebar: totals, revenue, the deal closest to closing, tasks, a pipeline you advance and a team ranking.

A whole screen, Sales. See it work: https://befui.vercel.app/dashboards/crm-desk

## When to use it

- CRM. Others for this job: `block:campaign-performance`, `block:sales-overview` (start here: deals by stage, calls, quotes), `block:sales-home` (one seller, one day), `block:deal-radar` (deals by closing date), `block:revenue-studio` (the funnel as the screen).

## Add it

```bash
npx github:RandomKid24/befui add block:crm-desk
```

```tsx
import CrmDesk from '@/blocks/crm-desk';

<CrmDesk />
```

The file lands in `src/blocks/crm-desk.tsx`. It comes with: [avatar](https://befui.vercel.app/r/avatar.md), [button](https://befui.vercel.app/r/button.md), [checkbox](https://befui.vercel.app/r/checkbox.md), [desk-kit](https://befui.vercel.app/r/desk-kit.md), [floating-shell](https://befui.vercel.app/r/floating-shell.md), [format](https://befui.vercel.app/r/format.md), [icons](https://befui.vercel.app/r/icons.md), [kanban](https://befui.vercel.app/r/kanban.md), [reveal](https://befui.vercel.app/r/reveal.md), [toast](https://befui.vercel.app/r/toast.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-crm-desk.json (`files[0].content`).

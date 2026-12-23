# Leave approvals (`block:leave-approvals`)

> Manager inbox with tabs, balance bars and approve or reject toasts.

A whole screen, People. See it work: https://befui.vercel.app/blocks/leave-approvals

## When to use it

- People and HR. Others for this job: `block:leave-request-form`, `block:new-hire-form`, `block:reorg-planner` (try a new structure), `block:hr-overview` (start here: who is away, leave, papers), `block:people-wall` (the whole team as tiles).

## Add it

```bash
npx github:RandomKid24/befui add block:leave-approvals
```

```tsx
import LeaveApprovals from '@/blocks/leave-approvals';

<LeaveApprovals />
```

The file lands in `src/blocks/leave-approvals.tsx`. It comes with: [avatar](https://befui.vercel.app/r/avatar.md), [badge](https://befui.vercel.app/r/badge.md), [button](https://befui.vercel.app/r/button.md), [card](https://befui.vercel.app/r/card.md), [empty-state](https://befui.vercel.app/r/empty-state.md), [icons](https://befui.vercel.app/r/icons.md), [progress](https://befui.vercel.app/r/progress.md), [tabs](https://befui.vercel.app/r/tabs.md), [toast](https://befui.vercel.app/r/toast.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-leave-approvals.json (`files[0].content`).

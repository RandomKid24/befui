# People overview (`block:hrms-overview`)

> People dashboard: a planned-absences timeline with weekends hatched and pending leave you approve in place, upcoming events, onboarding progress and an assistant that answers HR questions.

A whole screen, Teams. See it work: https://befui.vercel.app/dashboards/hrms-overview

## When to use it

- People and HR (start here). Others for this job: `block:employee-directory`, `block:leave-approvals`, `block:leave-request-form`, `block:new-hire-form`, `block:reorg-planner` (try a new structure).

## Add it

```bash
npx github:RandomKid24/befui add block:hrms-overview
```

```tsx
import HrmsOverview from '@/blocks/hrms-overview';

<HrmsOverview />
```

The file lands in `src/blocks/hrms-overview.tsx`. It comes with: [app-shell](https://befui.vercel.app/r/app-shell.md), [avatar](https://befui.vercel.app/r/avatar.md), [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md), [sidebar](https://befui.vercel.app/r/sidebar.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-hrms-overview.json (`files[0].content`).

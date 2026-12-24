# Team pulse (`block:team-pulse`)

> Team progress: three headline numbers, a performance chart against the last period with a tooltip you scrub, current tasks, a profile and a live activity feed.

A whole screen, Teams. See it work: https://befui.vercel.app/dashboards/team-pulse

## When to use it

- ERP or business home screen, company overview. Others for this job: `block:owner-overview` (start here: figures, chart, table and a list of decisions, from your own rows), `block:office-desk` (orders, bills, stock and customers in tabs), `work-screen` (the same frame for any other job), `block:analytics-dashboard` (cards people arrange themselves, from a list of orders), `block:sales-dashboard`.

## Add it

```bash
npx github:RandomKid24/befui add block:team-pulse
```

```tsx
import TeamPulse from '@/blocks/team-pulse';

<TeamPulse />
```

The file lands in `src/blocks/team-pulse.tsx`. It comes with: [app-shell](https://befui.vercel.app/r/app-shell.md), [avatar](https://befui.vercel.app/r/avatar.md), [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md), [segmented](https://befui.vercel.app/r/segmented.md), [sidebar](https://befui.vercel.app/r/sidebar.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-team-pulse.json (`files[0].content`).

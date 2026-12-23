# Analytics dashboard (`block:analytics-dashboard`)

> Full app screen: grouped sidebar, date-range switch, four KPI tiles with change chips, an AI insight strip, a total-profit chart you can scrub, a most-active-day bar chart and customer and repeat-rate panels.

A whole screen, Sales. See it work: https://befui.vercel.app/dashboards/analytics-dashboard

## When to use it

- ERP or business home screen, company overview. Others for this job: `block:sales-dashboard`, `block:finance-dashboard`, `block:team-pulse`, `block:owner-overview` (start here: figures, chart, table and a list of decisions, from your own rows), `work-screen` (the same frame for any other job).

## Add it

```bash
npx github:RandomKid24/befui add block:analytics-dashboard
```

```tsx
import AnalyticsDashboard from '@/blocks/analytics-dashboard';

<AnalyticsDashboard />
```

The file lands in `src/blocks/analytics-dashboard.tsx`. It comes with: [app-shell](https://befui.vercel.app/r/app-shell.md), [avatar](https://befui.vercel.app/r/avatar.md), [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md), [segmented](https://befui.vercel.app/r/segmented.md), [sidebar](https://befui.vercel.app/r/sidebar.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-analytics-dashboard.json (`files[0].content`).

# Sales dashboard (`block:sales-dashboard`)

> Revenue-first sales report: one large total with change chips, a dark best-deal tile, revenue by rep, a sales streak, deals by source that drive a hatched monthly chart, and weekly sales dynamics.

A whole screen, Sales. See it work: https://befui.vercel.app/dashboards/sales-dashboard

## When to use it

- ERP or business home screen, company overview. Others for this job: `block:finance-dashboard`, `block:team-pulse`, `block:owner-overview` (start here: figures, chart, table and a list of decisions, from your own rows), `work-screen` (the same frame for any other job), `block:analytics-dashboard` (cards people arrange themselves, from a list of orders).

## Add it

```bash
npx github:RandomKid24/befui add block:sales-dashboard
```

```tsx
import SalesDashboard from '@/blocks/sales-dashboard';

<SalesDashboard />
```

The file lands in `src/blocks/sales-dashboard.tsx`. It comes with: [app-shell](https://befui.vercel.app/r/app-shell.md), [avatar](https://befui.vercel.app/r/avatar.md), [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md), [segmented](https://befui.vercel.app/r/segmented.md), [sidebar](https://befui.vercel.app/r/sidebar.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-sales-dashboard.json (`files[0].content`).

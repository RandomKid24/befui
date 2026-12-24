# Finance dashboard (`block:finance-dashboard`)

> Money overview: a balance card, income against spending bars with a 6 or 12 month switch, recent activity, a working quick transfer, a tip tile that moves money to a goal and savings goals.

A whole screen, Money. See it work: https://befui.vercel.app/dashboards/finance-dashboard

## When to use it

- ERP or business home screen, company overview. Others for this job: `block:team-pulse`, `block:owner-overview` (start here: figures, chart, table and a list of decisions, from your own rows), `block:office-desk` (orders, bills, stock and customers in tabs), `work-screen` (the same frame for any other job), `block:analytics-dashboard` (cards people arrange themselves, from a list of orders).

## Add it

```bash
npx github:RandomKid24/befui add block:finance-dashboard
```

```tsx
import FinanceDashboard from '@/blocks/finance-dashboard';

<FinanceDashboard />
```

The file lands in `src/blocks/finance-dashboard.tsx`. It comes with: [app-shell](https://befui.vercel.app/r/app-shell.md), [avatar](https://befui.vercel.app/r/avatar.md), [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md), [segmented](https://befui.vercel.app/r/segmented.md), [sidebar](https://befui.vercel.app/r/sidebar.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-finance-dashboard.json (`files[0].content`).

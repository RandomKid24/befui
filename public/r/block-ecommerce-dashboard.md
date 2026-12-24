# Ecommerce dashboard (`block:ecommerce-dashboard`)

> Marketing-style dashboard: KPI tiles, a best-seller tile, sales overview as stacked monthly bars you can pick, a channel donut that follows the pick, recent orders and top products.

A whole screen, Sales. See it work: https://befui.vercel.app/dashboards/ecommerce-dashboard

## When to use it

- Shop (online shop). Others for this job: `block:checkout-page`, `block:invoice-page`, `block:store-day` (start here for shops with a counter: the day, shifts, shelves, cash).

## Add it

```bash
npx github:RandomKid24/befui add block:ecommerce-dashboard
```

```tsx
import EcommerceDashboard from '@/blocks/ecommerce-dashboard';

<EcommerceDashboard />
```

The file lands in `src/blocks/ecommerce-dashboard.tsx`. It comes with: [app-shell](https://befui.vercel.app/r/app-shell.md), [avatar](https://befui.vercel.app/r/avatar.md), [badge](https://befui.vercel.app/r/badge.md), [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md), [segmented](https://befui.vercel.app/r/segmented.md), [sidebar](https://befui.vercel.app/r/sidebar.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-ecommerce-dashboard.json (`files[0].content`).

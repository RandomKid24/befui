# Campaign performance (`block:campaign-performance`)

> Campaign overview: owner profile, goal tiles with gradient fills, a reach and leads chart you can scrub by month, upcoming sends and channel goals.

A whole screen, Sales. See it work: https://befui.vercel.app/dashboards/campaign-performance

## When to use it

- CRM. Others for this job: `block:sales-overview` (start here: deals by stage, calls, quotes), `block:sales-home` (one seller, one day), `block:deal-radar` (deals by closing date), `block:revenue-studio` (the funnel as the screen), `block:lead-pipeline` (inbox and stages).

## Add it

```bash
npx github:RandomKid24/befui add block:campaign-performance
```

```tsx
import CampaignPerformance from '@/blocks/campaign-performance';

<CampaignPerformance />
```

The file lands in `src/blocks/campaign-performance.tsx`. It comes with: [app-shell](https://befui.vercel.app/r/app-shell.md), [avatar](https://befui.vercel.app/r/avatar.md), [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md), [segmented](https://befui.vercel.app/r/segmented.md), [sidebar](https://befui.vercel.app/r/sidebar.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-campaign-performance.json (`files[0].content`).

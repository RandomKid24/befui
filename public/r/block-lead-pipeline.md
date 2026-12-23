# Lead pipeline (`block:lead-pipeline`)

> CRM inbox: a searchable deal list, a conversation with AI suggested replies, and a deal panel where you move the stage from New to Won.

A whole screen, Sales. See it work: https://befui.vercel.app/dashboards/lead-pipeline

## When to use it

- CRM (inbox and stages). Others for this job: `block:crm-desk`, `block:campaign-performance`, `block:sales-overview` (start here: deals by stage, calls, quotes), `block:deal-radar` (deals by closing date), `block:revenue-studio` (the funnel as the screen).

## Add it

```bash
npx github:RandomKid24/befui add block:lead-pipeline
```

```tsx
import LeadPipeline from '@/blocks/lead-pipeline';

<LeadPipeline />
```

The file lands in `src/blocks/lead-pipeline.tsx`. It comes with: [app-shell](https://befui.vercel.app/r/app-shell.md), [avatar](https://befui.vercel.app/r/avatar.md), [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md), [sidebar](https://befui.vercel.app/r/sidebar.md), [toast](https://befui.vercel.app/r/toast.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-lead-pipeline.json (`files[0].content`).

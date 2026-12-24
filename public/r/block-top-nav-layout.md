# Top-nav layout (`block:top-nav-layout`)

> App frame with a top navigation bar instead of a sidebar, with notifications, theme toggle and user menu.

A whole screen, App frames. See it work: https://befui.vercel.app/blocks/top-nav-layout

## When to use it

- App frame: sidebar, top bar and page (plain, no sidebar). Others for this job: `app-shell`, `cutout-shell` (dark sidebar, the page is cut out of the frame), `block:sales-home` (a finished screen on it), `tabs-shell` (records as tabs, two side by side, for ERP), `block:office-desk` (a finished screen on it).

## Add it

```bash
npx github:RandomKid24/befui add block:top-nav-layout
```

```tsx
import TopNavLayout from '@/blocks/top-nav-layout';

<TopNavLayout />
```

The file lands in `src/blocks/top-nav-layout.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [card](https://befui.vercel.app/r/card.md), [icons](https://befui.vercel.app/r/icons.md), [navbar](https://befui.vercel.app/r/navbar.md), [stat-card](https://befui.vercel.app/r/stat-card.md), [theme-toggle](https://befui.vercel.app/r/theme-toggle.md), [toast](https://befui.vercel.app/r/toast.md), [user-menu](https://befui.vercel.app/r/user-menu.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-top-nav-layout.json (`files[0].content`).

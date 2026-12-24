# Admin shell (`block:admin-shell`)

> Full app frame: grouped sidebar with nested links, topbar with search, alerts and user menu, and a dashboard page.

A whole screen, App frames. See it work: https://befui.vercel.app/blocks/admin-shell

## When to use it

- App frame: sidebar, top bar and page (plain). Others for this job: `block:top-nav-layout` (plain, no sidebar), `app-shell`, `cutout-shell` (dark sidebar, the page is cut out of the frame), `block:sales-home` (a finished screen on it), `tabs-shell` (records as tabs, two side by side, for ERP).

## Add it

```bash
npx github:RandomKid24/befui add block:admin-shell
```

```tsx
import AdminShell from '@/blocks/admin-shell';

<AdminShell />
```

The file lands in `src/blocks/admin-shell.tsx`. It comes with: [app-shell](https://befui.vercel.app/r/app-shell.md), [avatar](https://befui.vercel.app/r/avatar.md), [breadcrumb](https://befui.vercel.app/r/breadcrumb.md), [button](https://befui.vercel.app/r/button.md), [calendar](https://befui.vercel.app/r/calendar.md), [card](https://befui.vercel.app/r/card.md), [charts](https://befui.vercel.app/r/charts.md), [date-picker](https://befui.vercel.app/r/date-picker.md), [dropdown-menu](https://befui.vercel.app/r/dropdown-menu.md), [icons](https://befui.vercel.app/r/icons.md), [kbd](https://befui.vercel.app/r/kbd.md), [sidebar](https://befui.vercel.app/r/sidebar.md), [stat-card](https://befui.vercel.app/r/stat-card.md), [timeline](https://befui.vercel.app/r/timeline.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-admin-shell.json (`files[0].content`).

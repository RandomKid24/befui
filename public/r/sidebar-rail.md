# Sidebar rail (`sidebar-rail`)

> Narrow icon-only column for apps with a few big areas. Labels in a tooltip, an active bar, unread badges and a footer slot for the user.

Group: Navigation. See it work: https://befui.vercel.app/#/components/sidebar-rail

## When to use it

- Frame and navigation. Others for this job: `sidebar-settings`, `sidebar-docs`, `floating-shell` (menu floating over a backdrop), `settings-layout`, `navbar`.

## Add it

```bash
npx github:RandomKid24/befui add sidebar-rail
```

```tsx
import { SidebarRail } from '@/components/ui/sidebar-rail';
```

The file lands in `src/components/ui/sidebar-rail.tsx`. It comes with: [motion-hooks](https://befui.vercel.app/r/motion-hooks.md), [tooltip](https://befui.vercel.app/r/tooltip.md).

## Props

### SidebarRail
A narrow icon-only column for apps with a few big areas (Home, Inbox, Files). Labels show in a tooltip. Put the user or settings in `footer`.

- `items` (required): `RailItem[]`
- `value` (required): `string`
- `onChange` (required): `(id: string) => void`
- `header`: `React.ReactNode`
- `footer`: `React.ReactNode`
- `className`: `string`

## Types

```ts
interface RailItem { id: string; label: string; icon: React.ReactNode; /** Red dot with a count, e.g. unread. */ badge?: number }
```

## Example

```tsx
import * as React from 'react';
import { SidebarRail } from '@/components/ui/sidebar-rail';
import { Avatar } from '@/components/ui/avatar';
import { BellIcon, CalendarIcon, FolderIcon, HomeIcon, InboxIcon } from '@/components/ui/icons';

function Page({ title }: { title: string }) {
  return (
    <div className="flex-1 p-6">
      <h3 className="text-lg font-semibold capitalize">{title}</h3>
      <div className="mt-4 grid gap-2"><div className="h-3 w-3/4 rounded bg-muted" /><div className="h-3 w-1/2 rounded bg-muted" /><div className="h-24 rounded-lg bg-muted/60" /></div>
    </div>
  );
}

const items = [
  { id: 'home', label: 'Home', icon: <HomeIcon /> },
  { id: 'inbox', label: 'Inbox', icon: <InboxIcon />, badge: 4 },
  { id: 'files', label: 'Files', icon: <FolderIcon /> },
  { id: 'calendar', label: 'Calendar', icon: <CalendarIcon /> },
  { id: 'alerts', label: 'Alerts', icon: <BellIcon />, badge: 12 },
];

export default function SidebarRailDemo() {
  const [v, setV] = React.useState('home');
  return (
    <div className="flex h-[26rem] w-full max-w-3xl overflow-hidden rounded-xl border bg-background">
      <SidebarRail items={items} value={v} onChange={setV} header={<span className="grid size-9 place-items-center rounded-xl bg-primary text-sm font-semibold text-primary-foreground">B</span>} footer={<Avatar name="Meera Iyer" size="sm" />} />
      <Page title={v} />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-sidebar-rail>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/sidebar-rail.json

Source: https://befui.vercel.app/r/sidebar-rail.json (`files[0].content`).

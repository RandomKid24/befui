# App shell (`app-shell`)

> Sidebar, topbar and scrolling content area, plus a page header.

Group: Layout. See it work: https://befui.vercel.app/components/app-shell

## When to use it

- Frame and navigation. Others for this job: `sidebar`, `sidebar-workspace`, `sidebar-split`, `sidebar-rail`, `sidebar-settings`.
- App frame: sidebar, top bar and page. Others for this job: `cutout-shell` (dark sidebar, the page is cut out of the frame), `block:sales-home` (a finished screen on it), `tabs-shell` (records as tabs, two side by side, for ERP), `block:office-desk` (a finished screen on it), `horizon-shell` (no sidebar, a chart behind the top bar).

## Add it

```bash
npx github:RandomKid24/befui add app-shell
```

```tsx
import { AppShell, Topbar, AppContent, PageHeader } from '@/components/ui/app-shell';
```

The file lands in `src/components/ui/app-shell.tsx`. It comes with: [sidebar](https://befui.vercel.app/r/sidebar.md).

## Props

### AppShell
Page frame: sidebar on the left, topbar and scrolling content on the right. It fills its parent's height, so give the parent one (h-screen for a full app).

- `sidebar` (required): `React.ReactNode`
- `children` (required): `React.ReactNode`
- `className`: `string`
- `defaultCollapsed`: `boolean`

### Topbar
Sticky top bar. Starts with the sidebar toggle, then your children.

- `children`: `React.ReactNode`
- `className`: `string`

### AppContent

Takes HTML attributes.

### PageHeader

- `title` (required): `string`
- `description`: `string`
- `actions`: `React.ReactNode`
- `className`: `string`

## Example

```tsx
import { BellIcon, HomeIcon, SearchIcon, SettingsIcon, UsersIcon } from '@/components/ui/icons';
import { AppContent, AppShell, PageHeader, Topbar } from '@/components/ui/app-shell';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Kbd } from '@/components/ui/kbd';
import { Sidebar, SidebarContent, SidebarHeader, SidebarItem } from '@/components/ui/sidebar';

/** Minimal frame. See the Admin shell block for a full one. */
export default function AppShellDemo() {
  return (
    <div className="h-[420px] overflow-hidden rounded-xl border text-left">
      <AppShell className="h-full" sidebar={
        <Sidebar>
          <SidebarHeader><span className="text-sm font-semibold">My app</span></SidebarHeader>
          <SidebarContent>
            <SidebarItem icon={<HomeIcon />} label="Home" active />
            <SidebarItem icon={<UsersIcon />} label="Team" />
            <SidebarItem icon={<SettingsIcon />} label="Settings" />
          </SidebarContent>
        </Sidebar>
      }>
        <Topbar>
          <button className="ml-2 hidden h-8 w-56 items-center gap-2 rounded-md border bg-muted/60 px-2.5 text-[13px] text-muted-foreground sm:flex"><SearchIcon className="size-3.5" /> Search <Kbd className="ml-auto">/</Kbd></button>
          <Button variant="ghost" size="icon-sm" className="ml-auto" aria-label="Notifications"><BellIcon /></Button>
        </Topbar>
        <AppContent>
          <PageHeader title="Home" description="Content scrolls here, the sidebar and topbar stay put." actions={<Button size="sm">New</Button>} />
          <Card className="p-5 text-[13px] text-muted-foreground">Your page goes here.</Card>
        </AppContent>
      </AppShell>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-app-shell>`, `<bef-topbar>`, `<bef-app-content>`, `<bef-page-header>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/app-shell.json

Source: https://befui.vercel.app/r/app-shell.json (`files[0].content`).

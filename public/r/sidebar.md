# Sidebar (`sidebar`)

> Collapsible nav with groups, nested links and badges. Icon rail on desktop, slide-over on mobile.

Group: Layout. See it work: https://befui.vercel.app/components/sidebar

## When to use it

- Frame and navigation. Others for this job: `sidebar-workspace`, `sidebar-split`, `sidebar-rail`, `sidebar-settings`, `sidebar-docs`.

## Add it

```bash
npx github:RandomKid24/befui add sidebar
```

```tsx
import { SidebarProvider, SidebarTrigger, Sidebar, SidebarHeader, SidebarContent, SidebarFooter, SidebarGroup, SidebarItem, useSidebar } from '@/components/ui/sidebar';
```

The file lands in `src/components/ui/sidebar.tsx`. It comes with: [dialog](https://befui.vercel.app/r/dialog.md), [icons](https://befui.vercel.app/r/icons.md), [tooltip](https://befui.vercel.app/r/tooltip.md).

## Props

### SidebarProvider

- `children` (required): `React.ReactNode`
- `defaultCollapsed`: `boolean`, default `false`

### SidebarTrigger
Collapses the rail on desktop and opens the slide-over on mobile.

- `className`: `string`

### Sidebar

- `children` (required): `React.ReactNode`
- `className`: `string`

### SidebarHeader

Takes <div> attributes.

### SidebarContent

Takes <div> attributes.

### SidebarFooter

Takes <div> attributes.

### SidebarGroup

- `label`: `string`
- `children` (required): `React.ReactNode`

### SidebarItem

- `icon`: `React.ReactNode`
- `label` (required): `string`
- `href`: `string`
- `active`: `boolean`
- `badge`: `React.ReactNode`. Small count shown on the right, or as a dot when collapsed
- `onClick`: `() => void`
- `items`: `SidebarSubItem[]`. Nested links. Makes the item expandable

## Types

```ts
interface SidebarSubItem {
  label: string;
  href?: string;
  active?: boolean;
  onClick?: () => void;
}
```

## Functions

- `useSidebar()`

## Example

```tsx
import * as React from 'react';
import { BarChartIcon, CalendarIcon, InboxIcon, LayoutDashboardIcon, MegaphoneIcon, SettingsIcon, UsersIcon } from '@/components/ui/icons';
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarHeader, SidebarItem, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

// what each page lists: name, note, state
const pages: Record<string, [string, string, string][]> = {
  Dashboard: [['Kabir Shah', 'Leave, 28 to 30 December', 'Waiting'], ['Diya Rao', 'Offer letter for Zoya Ali', 'Waiting'], ['Rohan Das', 'Laptop, ₹1,45,000', 'Approved'], ['Isha Nair', 'Travel to Pune, 4 January', 'Approved'], ['Leela Iyer', 'Leave, 2 January', 'Approved']],
  Inbox: [['Aarav Mehta', 'Can we move the review to Thursday?', 'New'], ['Isha Nair', 'Payroll is ready to check', 'New'], ['Kabir Shah', 'Thanks, that works', 'Read']],
  Employees: [['Aarav Mehta', 'Engineering, Pune', 'Here'], ['Diya Rao', 'Design, Mumbai', 'Here'], ['Kabir Shah', 'Sales, Bengaluru', 'On leave'], ['Leela Iyer', 'Support, Chennai', 'Here']],
  Leave: [['Kabir Shah', '3 days, 28 to 30 December', 'Waiting'], ['Leela Iyer', '1 day, 2 January', 'Approved'], ['Rohan Das', '5 days, 11 to 15 January', 'Approved']],
  Campaigns: [['Winter hiring', '412 people opened it', 'Running'], ['Refer a friend', '38 names so far', 'Running'], ['Campus tour', 'Ended on 30 November', 'Done']],
  Reports: [['Headcount', '142 people, 4 more than in November', 'Ready'], ['Payroll', 'December 2026', 'Ready'], ['Leave taken', 'This year', 'Ready']],
  Settings: [['Working hours', '09:30 to 18:30', 'On'], ['Public holidays', '14 days in 2027', 'On'], ['Approve short leave by itself', 'Up to 1 day', 'Off']],
};

export default function SidebarDemo() {
  const [page, setPage] = React.useState('Dashboard');
  const [sub, setSub] = React.useState('Requests');
  const go = (p: string) => () => setPage(p);
  return (
    <SidebarProvider>
      <div className="flex h-[440px] w-full overflow-hidden rounded-xl border bg-background text-left">
        <Sidebar>
          <SidebarHeader>
            <span className="grid size-7 shrink-0 place-items-center rounded-md bg-primary text-xs font-bold text-primary-foreground">A</span>
            <span className="truncate text-sm font-semibold">Acme HR</span>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup label="Overview">
              <SidebarItem icon={<LayoutDashboardIcon />} label="Dashboard" active={page === 'Dashboard'} onClick={go('Dashboard')} />
              <SidebarItem icon={<InboxIcon />} label="Inbox" badge="3" active={page === 'Inbox'} onClick={go('Inbox')} />
            </SidebarGroup>
            <SidebarGroup label="People">
              <SidebarItem icon={<UsersIcon />} label="Employees" active={page === 'Employees'} onClick={go('Employees')} />
              <SidebarItem
                icon={<CalendarIcon />}
                label="Leave"
                active={page === 'Leave'}
                items={['Requests', 'Balances', 'Calendar'].map((l) => ({ label: l, active: page === 'Leave' && sub === l, onClick: () => { setPage('Leave'); setSub(l); } }))}
              />
            </SidebarGroup>
            <SidebarGroup label="Marketing">
              <SidebarItem icon={<MegaphoneIcon />} label="Campaigns" active={page === 'Campaigns'} onClick={go('Campaigns')} />
              <SidebarItem icon={<BarChartIcon />} label="Reports" active={page === 'Reports'} onClick={go('Reports')} />
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter>
            <SidebarItem icon={<SettingsIcon />} label="Settings" active={page === 'Settings'} onClick={go('Settings')} />
          </SidebarFooter>
        </Sidebar>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex h-14 items-center gap-3 border-b px-4">
            <SidebarTrigger />
            <span className="text-sm font-medium">{page}{page === 'Leave' ? ` / ${sub}` : ''}</span>
            <Avatar name="Aarav Mehta" size="xs" className="ml-auto" />
          </div>
          <ul className="divide-y overflow-auto text-[13px]">
            {pages[page]!.map(([name, note, state]) => (
              <li key={name} className="flex items-center gap-3 px-5 py-3.5">
                <Avatar name={name} />
                <span className="min-w-0 flex-1"><span className="block truncate font-medium">{name}</span><span className="block truncate text-muted-foreground">{note}</span></span>
                <Badge variant={/Waiting|New|leave/.test(state) ? 'warning' : /Off|Read|Done/.test(state) ? 'outline' : 'success'}>{state}</Badge>
              </li>
            ))}
          </ul>
          <p className="mt-auto border-t px-5 py-3 text-xs text-muted-foreground">Press the button at the top to fold the sidebar. Its names then show when you point at an icon.</p>
        </div>
      </div>
    </SidebarProvider>
  );
}
```

## Without React

- HTML and htmx: `<bef-sidebar-provider>`, `<bef-sidebar-trigger>`, `<bef-sidebar>`, `<bef-sidebar-header>`, `<bef-sidebar-content>`, `<bef-sidebar-footer>`, `<bef-sidebar-group>`, `<bef-sidebar-item>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/sidebar.json

Source: https://befui.vercel.app/r/sidebar.json (`files[0].content`).

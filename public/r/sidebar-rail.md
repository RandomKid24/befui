# Sidebar rail (`sidebar-rail`)

> Narrow icon-only column for apps with a few big areas. Labels in a tooltip, an active bar, unread badges and a footer slot for the user.

Group: Navigation. See it work: https://befui.vercel.app/components/sidebar-rail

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

// title, then rows of name, note and what stands at the end
const pages: Record<string, [string, [string, string, string][]]> = {
  home: ['Good to see you, Meera', [['Kabir Shah', 'Asked for leave, 28 to 30 December', '2 min'], ['Diya Rao', 'Sent the offer letter for approval', '1 h'], ['Rohan Das', 'Finished the onboarding list', '3 h'], ['Isha Nair', 'Changed the holiday calendar', 'Yesterday']]],
  inbox: ['Inbox', [['Aarav Mehta', 'Can we move the review to Thursday?', '09:40'], ['Harbour House', 'Signed contract attached', '09:12'], ['Isha Nair', 'Payroll is ready to check', 'Mon'], ['Leela Iyer', 'New laptop request', 'Mon']]],
  files: ['Files', [['Offer letters', '14 files', '2.1 MB'], ['Payslips 2026', '132 files', '18 MB'], ['Policies', '9 files', '4.6 MB']]],
  calendar: ['Today', [['Stand up', 'Everyone, 15 minutes', '10:00'], ['Interview', 'Senior engineer, with Kabir', '11:30'], ['Payroll check', 'With Finance', '16:00']]],
  alerts: ['Alerts', [['Badge reader', 'Front door has been offline since 08:10', '08:12'], ['Leave policy', 'Two people have not read it yet', 'Mon'], ['Contracts', 'Three end this month', '1 Dec']]],
};

function Page({ id }: { id: string }) {
  const [title, rows] = pages[id]!;
  return (
    <div className="min-w-0 flex-1 overflow-auto p-6">
      <h3 className="text-lg font-semibold">{title}</h3>
      <ul className="mt-4 divide-y rounded-lg border">
        {rows.map(([name, note, end]) => (
          <li key={name} className="flex items-center gap-3 px-4 py-2.5 text-[13px]">
            <Avatar name={name} />
            <span className="min-w-0 flex-1"><span className="block truncate font-medium">{name}</span><span className="block truncate text-muted-foreground">{note}</span></span>
            <span className="shrink-0 text-xs text-muted-foreground tabular-nums">{end}</span>
          </li>
        ))}
      </ul>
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
    <div className="flex h-[26rem] w-full overflow-hidden rounded-xl border bg-background">
      <SidebarRail items={items} value={v} onChange={setV} header={<span className="grid size-9 place-items-center rounded-xl bg-primary text-sm font-semibold text-primary-foreground">B</span>} footer={<Avatar name="Meera Iyer" size="sm" />} />
      <Page id={v} />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-sidebar-rail>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/sidebar-rail.json

Source: https://befui.vercel.app/r/sidebar-rail.json (`files[0].content`).

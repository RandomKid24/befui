# Workspace sidebar (`sidebar-workspace`)

> The everyday app sidebar: workspace switcher on top, search button, collapsible groups with counts, and the user with settings at the bottom.

Group: Navigation. See it work: https://befui.vercel.app/components/sidebar-workspace

## When to use it

- Frame and navigation. Others for this job: `sidebar-split`, `sidebar-rail`, `sidebar-settings`, `sidebar-docs`, `floating-shell` (menu floating over a backdrop).

## Add it

```bash
npx github:RandomKid24/befui add sidebar-workspace
```

```tsx
import { SidebarWorkspace } from '@/components/ui/sidebar-workspace';
```

The file lands in `src/components/ui/sidebar-workspace.tsx`. It comes with: [avatar](https://befui.vercel.app/r/avatar.md), [icons](https://befui.vercel.app/r/icons.md), [kbd](https://befui.vercel.app/r/kbd.md).

## Props

### SidebarWorkspace
The everyday app sidebar: your workspace on top (pass `header`, e.g. an OrgSwitcher), a search button, collapsible groups like Favorites and Projects with counts, and you plus settings at the bottom.

- `header`: `React.ReactNode`
- `groups` (required): `WorkspaceGroup[]`
- `value` (required): `string`
- `onChange` (required): `(id: string) => void`
- `onSearch`: `() => void`
- `user`: `{ name: string; email?: string }`
- `onSettings`: `() => void`
- `className`: `string`

## Types

```ts
interface WorkspaceGroup { id: string; label: string; items: WorkspaceItem[]; /** Start collapsed. */ collapsed?: boolean }

interface WorkspaceItem { id: string; label: string; icon?: React.ReactNode; /** Unread or open count. */ count?: number }
```

## Example

```tsx
import * as React from 'react';
import { SidebarWorkspace } from '@/components/ui/sidebar-workspace';
import { Avatar } from '@/components/ui/avatar';
import { OrgSwitcher } from '@/components/ui/org-switcher';
import { CalendarIcon, FileTextIcon, FolderIcon, HomeIcon, InboxIcon, StarIcon } from '@/components/ui/icons';

// title, then rows of name, note and what stands at the end
const pages: Record<string, [string, [string, string, string][]]> = {
  home: ['Home', [['Website relaunch', '8 open tasks, due 15 January', '64%'], ['HR portal', '2 open tasks, due 30 January', '41%'], ['Mobile app', 'Waiting for the store review', '90%'], ['Team handbook', 'Diya Rao changed it', 'Today']]],
  inbox: ['Inbox', [['Diya Rao', 'Is the new home page ready to read?', '10:24'], ['Kabir Shah', 'Shared the Q4 roadmap', '09:50'], ['Isha Nair', 'Asked you to review HR portal', 'Tue']]],
  calendar: ['Today', [['Stand up', 'Everyone, 15 minutes', '10:00'], ['Design review', 'Website relaunch', '14:30'], ['Call with Harbour House', 'Contract for 2027', '17:00']]],
  roadmap: ['Q4 roadmap', [['Search in every app', 'Rohan Das', 'Done'], ['Offline mode', 'Aarav Mehta', 'Now'], ['Shared calendars', 'Isha Nair', 'Next']]],
  handbook: ['Team handbook', [['How we work', 'Changed by Diya Rao', 'Today'], ['Leave and holidays', 'Changed by Isha Nair', '12 Dec'], ['Travel', 'Changed by Kabir Shah', '3 Nov']]],
  website: ['Website relaunch', [['Write the pricing page', 'Diya Rao', '18 Dec'], ['Move the blog', 'Rohan Das', '20 Dec'], ['Test on phones', 'Aarav Mehta', '4 Jan']]],
  mobile: ['Mobile app', [['Store review', 'Sent on 21 December', 'Waiting'], ['Release notes', 'Diya Rao', 'Done']]],
  hr: ['HR portal', [['Leave balance page', 'Aarav Mehta', '10 Jan'], ['Sign in with Google', 'Rohan Das', '14 Jan']]],
};

function Page({ id }: { id: string }) {
  const [title, rows] = pages[id]!;
  return (
    <div className="min-w-80 flex-1 overflow-auto p-6">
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

const orgs = [{ id: 'a', name: 'Aureole', plan: 'Team' }, { id: 'b', name: 'Beforth', plan: 'Free' }];
const groups = [
  { id: 'main', label: 'Workspace', items: [{ id: 'home', label: 'Home', icon: <HomeIcon /> }, { id: 'inbox', label: 'Inbox', icon: <InboxIcon />, count: 3 }, { id: 'calendar', label: 'Calendar', icon: <CalendarIcon /> }] },
  { id: 'fav', label: 'Favorites', items: [{ id: 'roadmap', label: 'Q4 roadmap', icon: <StarIcon /> }, { id: 'handbook', label: 'Team handbook', icon: <FileTextIcon /> }] },
  { id: 'projects', label: 'Projects', items: [{ id: 'website', label: 'Website relaunch', icon: <FolderIcon />, count: 8 }, { id: 'mobile', label: 'Mobile app', icon: <FolderIcon /> }, { id: 'hr', label: 'HR portal', icon: <FolderIcon />, count: 2 }] },
];

export default function SidebarWorkspaceDemo() {
  const [v, setV] = React.useState('home');
  const [org, setOrg] = React.useState('a');
  return (
    <div className="flex h-[26rem] w-full overflow-x-auto overflow-y-hidden rounded-xl border bg-background">
      <SidebarWorkspace header={<OrgSwitcher orgs={orgs} value={org} onChange={setOrg} />} groups={groups} value={v} onChange={setV} onSearch={() => {}} user={{ name: 'Meera Iyer', email: 'meera@aureole.in' }} onSettings={() => {}} />
      <Page id={v} />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-sidebar-workspace>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/sidebar-workspace.json

Source: https://befui.vercel.app/r/sidebar-workspace.json (`files[0].content`).

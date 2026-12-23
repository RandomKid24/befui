# Workspace sidebar (`sidebar-workspace`)

> The everyday app sidebar: workspace switcher on top, search button, collapsible groups with counts, and the user with settings at the bottom.

Group: Navigation. See it work: https://befui.vercel.app/#/components/sidebar-workspace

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
import { OrgSwitcher } from '@/components/ui/org-switcher';
import { CalendarIcon, FileTextIcon, FolderIcon, HomeIcon, InboxIcon, StarIcon } from '@/components/ui/icons';

function Page({ title }: { title: string }) {
  return (
    <div className="flex-1 p-6">
      <h3 className="text-lg font-semibold capitalize">{title}</h3>
      <div className="mt-4 grid gap-2"><div className="h-3 w-3/4 rounded bg-muted" /><div className="h-3 w-1/2 rounded bg-muted" /><div className="h-24 rounded-lg bg-muted/60" /></div>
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
    <div className="flex h-[26rem] w-full max-w-3xl overflow-hidden rounded-xl border bg-background">
      <SidebarWorkspace header={<OrgSwitcher orgs={orgs} value={org} onChange={setOrg} />} groups={groups} value={v} onChange={setV} onSearch={() => {}} user={{ name: 'Meera Iyer', email: 'meera@aureole.in' }} onSettings={() => {}} />
      <Page title={v} />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-sidebar-workspace>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/sidebar-workspace.json

Source: https://befui.vercel.app/r/sidebar-workspace.json (`files[0].content`).

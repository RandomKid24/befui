# Sidebar with panel (`sidebar-split`)

> An icon rail that picks the area and a wider panel listing the pages of that area with counts. For apps with many pages under a few areas.

Group: Navigation. See it work: https://befui.vercel.app/components/sidebar-split

## When to use it

- Frame and navigation. Others for this job: `sidebar-rail`, `sidebar-settings`, `sidebar-docs`, `floating-shell` (menu floating over a backdrop), `settings-layout`.

## Add it

```bash
npx github:RandomKid24/befui add sidebar-split
```

```tsx
import { SidebarSplit } from '@/components/ui/sidebar-split';
```

The file lands in `src/components/ui/sidebar-split.tsx`. It comes with: [tooltip](https://befui.vercel.app/r/tooltip.md).

## Props

### SidebarSplit
Two columns: an icon rail picks the area, a wider panel next to it lists that area's pages. Fits apps with many pages under a few areas (Projects, People, Billing) without a long scrolling list.

- `sections` (required): `SplitSection[]`
- `section` (required): `string`
- `onSection` (required): `(id: string) => void`
- `link` (required): `string`
- `onLink` (required): `(id: string) => void`
- `footer`: `React.ReactNode`
- `className`: `string`

## Types

```ts
interface SplitSection {
  id: string;
  label: string;
  icon: React.ReactNode;
  links: { id: string; label: string; count?: number }[];
}
```

## Example

```tsx
import * as React from 'react';
import { SidebarSplit } from '@/components/ui/sidebar-split';
import { Avatar } from '@/components/ui/avatar';
import { CreditCardIcon, FolderIcon, UsersIcon } from '@/components/ui/icons';

// title, then rows of name, note and what stands at the end
const pages: Record<string, [string, [string, string, string][]]> = {
  all: ['All projects', [['Website relaunch', 'Diya Rao, due 15 January', '64%'], ['HR portal', 'Aarav Mehta, due 30 January', '41%'], ['Mobile app', 'Rohan Das, in review', '90%'], ['Warehouse move', 'Kabir Shah, due 2 March', '12%']]],
  mine: ['Assigned to me', [['HR portal', '4 tasks for you', '41%'], ['Warehouse move', '2 tasks for you', '12%']]],
  archived: ['Archived', [['Office in Pune', 'Closed on 4 June', '100%'], ['New brand', 'Closed on 19 March', '100%']]],
  directory: ['Directory', [['Aarav Mehta', 'Engineering, Pune', 'Lead'], ['Diya Rao', 'Design, Mumbai', 'Lead'], ['Kabir Shah', 'Sales, Bengaluru', ''], ['Leela Iyer', 'Support, Chennai', '']]],
  teams: ['Teams', [['Engineering', 'Led by Aarav Mehta', '34 people'], ['Design', 'Led by Diya Rao', '9 people'], ['Sales', 'Led by Kabir Shah', '21 people']]],
  invites: ['Pending invites', [['Zoya Ali', 'Sent by Meera Iyer', '2 days'], ['Joel Mathew', 'Sent by Meera Iyer', '3 days'], ['Tariq Aziz', 'Sent by Kabir Shah', '6 days']]],
  plan: ['Plan', [['Business, yearly', 'Renews on 14 January', '₹1,299 a seat'], ['Seats', '128 of 150 in use', '22 free']]],
  invoices: ['Invoices', [['December 2026', 'Paid on 2 December', '₹1,66,272'], ['November 2026', 'Paid on 2 November', '₹1,64,973'], ['October 2026', 'Paid on 2 October', '₹1,62,375']]],
  methods: ['Payment methods', [['HDFC card', 'Ends in 4111, until 08/28', 'In use'], ['Bank transfer', 'For yearly bills', '']]],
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

const sections = [
  { id: 'projects', label: 'Projects', icon: <FolderIcon />, links: [{ id: 'all', label: 'All projects', count: 24 }, { id: 'mine', label: 'Assigned to me', count: 6 }, { id: 'archived', label: 'Archived' }] },
  { id: 'people', label: 'People', icon: <UsersIcon />, links: [{ id: 'directory', label: 'Directory', count: 128 }, { id: 'teams', label: 'Teams', count: 9 }, { id: 'invites', label: 'Pending invites', count: 3 }] },
  { id: 'billing', label: 'Billing', icon: <CreditCardIcon />, links: [{ id: 'plan', label: 'Plan' }, { id: 'invoices', label: 'Invoices' }, { id: 'methods', label: 'Payment methods' }] },
];

export default function SidebarSplitDemo() {
  const [section, setSection] = React.useState('projects');
  const [link, setLink] = React.useState('all');
  return (
    <div className="flex h-[26rem] w-full overflow-x-auto overflow-y-hidden rounded-xl border bg-background">
      <SidebarSplit sections={sections} section={section} onSection={(s) => { setSection(s); setLink(sections.find((x) => x.id === s)!.links[0].id); }} link={link} onLink={setLink} footer={<Avatar name="Meera Iyer" size="sm" />} />
      <Page id={link} />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-sidebar-split>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/sidebar-split.json

Source: https://befui.vercel.app/r/sidebar-split.json (`files[0].content`).

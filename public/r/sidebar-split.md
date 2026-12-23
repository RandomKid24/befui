# Sidebar with panel (`sidebar-split`)

> An icon rail that picks the area and a wider panel listing the pages of that area with counts. For apps with many pages under a few areas.

Group: Navigation. See it work: https://befui.vercel.app/#/components/sidebar-split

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

function Page({ title }: { title: string }) {
  return (
    <div className="flex-1 p-6">
      <h3 className="text-lg font-semibold capitalize">{title}</h3>
      <div className="mt-4 grid gap-2"><div className="h-3 w-3/4 rounded bg-muted" /><div className="h-3 w-1/2 rounded bg-muted" /><div className="h-24 rounded-lg bg-muted/60" /></div>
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
    <div className="flex h-[26rem] w-full max-w-3xl overflow-hidden rounded-xl border bg-background">
      <SidebarSplit sections={sections} section={section} onSection={(s) => { setSection(s); setLink(sections.find((x) => x.id === s)!.links[0].id); }} link={link} onLink={setLink} footer={<Avatar name="Meera Iyer" size="sm" />} />
      <Page title={link} />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-sidebar-split>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/sidebar-split.json

Source: https://befui.vercel.app/r/sidebar-split.json (`files[0].content`).

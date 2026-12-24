# Tabs shell (`tabs-shell`)

> An app frame for people with many records open. Each page is a tab that belongs to the sheet under it. Drag a tab onto the page and two pages stand side by side, with one tab for both. Pages keep what was typed in them, and you get the open tabs to save.

Group: Layout. See it work: https://befui.vercel.app/components/tabs-shell

## When to use it

- App frame: sidebar, top bar and page (records as tabs, two side by side, for ERP). Others for this job: `block:office-desk` (a finished screen on it), `horizon-shell` (no sidebar, a chart behind the top bar), `block:cash-ahead` (a finished screen on it), `shelf-shell` (pages side by side like books, no sidebar), `block:people-shelf` (a finished screen on it).

## Add it

```bash
npx github:RandomKid24/befui add tabs-shell
```

```tsx
import { TabsShell, openTab, closeTab } from '@/components/ui/tabs-shell';
```

The file lands in `src/components/ui/tabs-shell.tsx`. It comes with: [dialog](https://befui.vercel.app/r/dialog.md), [icons](https://befui.vercel.app/r/icons.md), [motion-hooks](https://befui.vercel.app/r/motion-hooks.md).

## Props

### TabsShell
A desk for people who work in many records at once. Every page they open is a tab that is part of the sheet under it. Pull a tab onto the page, or press the columns button in the menu, and two pages stand side by side; their tabs become one. Pages stay as they were left, also what was typed in them. Tabs can be dragged, closed with the middle button or Delete, and moved with Shift and the arrow keys. On a narrow screen the open pages are a list.

- `brand` (required): `React.ReactNode`
- `menu` (required): `readonly { label: string; ids: readonly string[] }[]`. The pages in the menu, by id. Records do not have to be in it
- `page` (required): `(id: string) => TabPage | undefined`. The page of an id. Return undefined when it no longer exists, and it is left out
- `value` (required): `TabsState`
- `onChange` (required): `(next: TabsState) => void`
- `find`: `(words: string) => readonly string[]`. Ids for a search. Without it, the search looks through the menu
- `actions`: `React.ReactNode`
- `className`: `string`

## Types

```ts
interface TabPage { label: string; icon?: React.ReactNode; /** A word beside the label in the menu, such as an amount. */ hint?: React.ReactNode; /** `go` opens another page on the other side when two are open, and here otherwise. `beside` always opens it on the other side. */ body: (go: (id: string) => void, beside: (id: string) => void) => React.ReactNode }

interface TabsState { open: readonly string[]; active: string; beside?: string }
```

## Functions

- `openTab(s: TabsState, id: string, beside = false): TabsState`: Opens a page, next to the one in front. With `beside`, both stay on screen.
- `closeTab(s: TabsState, id: string): TabsState`: Closes a page. The page beside it, or else its neighbour, comes to the front.

## Example

```tsx
import * as React from 'react';
import { Avatar } from '@/components/ui/avatar';
import { FileTextIcon, HomeIcon, UsersIcon } from '@/components/ui/icons';
import { TabsShell, type TabPage, type TabsState } from '@/components/ui/tabs-shell';

const people: Record<string, { name: string; about: string; facts: [string, string][] }> = {
  asha: { name: 'Asha Rao', about: 'Leads the Pune office', facts: [['Phone', '98200 14410'], ['Works', 'Monday to Friday'], ['Here since', 'June 2019'], ['Leave left', '11 days'], ['Reports to', 'Meera Iyer']] },
  joel: { name: 'Joel Mathew', about: 'Looks after suppliers', facts: [['Phone', '98200 27731'], ['Works', 'Monday to Saturday'], ['Here since', 'May 2021'], ['Leave left', '4 days'], ['Reports to', 'Asha Rao']] },
  zoya: { name: 'Zoya Ali', about: 'New since March', facts: [['Phone', '98200 60254'], ['Works', 'Tuesday to Saturday'], ['Here since', 'March 2026'], ['Leave left', '9 days'], ['Reports to', 'Asha Rao']] },
};
const body = 'p-6 text-sm', link = 'rounded font-medium text-primary outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring';

// `go` opens a page, `beside` opens it next to this one
function page(id: string): TabPage | undefined {
  if (id === 'home') return { label: 'Home', icon: <HomeIcon />, body: (_go, beside) => <div className={body}><h1 className="mb-3 text-xl font-semibold tracking-tight">Team</h1><ul className="divide-y rounded-xl border">{Object.entries(people).map(([k, p]) => <li key={k} className="flex items-center gap-3 px-4 py-3"><Avatar name={p.name} /><span className="min-w-0"><button type="button" className={link} onClick={() => beside(k)}>{p.name}</button><span className="block truncate text-[13px] text-muted-foreground">{p.about}</span></span></li>)}</ul></div> };
  if (id === 'notes') return { label: 'Notes', icon: <FileTextIcon />, body: () => <div className={body}><h1 className="mb-3 text-xl font-semibold tracking-tight">Notes</h1><textarea aria-label="Notes" rows={5} placeholder="Type here, switch tabs, come back" className="w-full rounded-xl border bg-transparent p-3 outline-none focus-visible:ring-2 focus-visible:ring-ring" /></div> };
  const p = people[id];
  return p && { label: p.name, icon: <UsersIcon />, body: () => <div className={body}><h1 className="text-xl font-semibold tracking-tight">{p.name}</h1><p className="mt-1 text-muted-foreground">{p.about}</p><dl className="mt-4 divide-y rounded-xl border">{p.facts.map(([k, v]) => <div key={k} className="flex justify-between gap-4 px-4 py-2.5"><dt className="text-muted-foreground">{k}</dt><dd className="font-medium">{v}</dd></div>)}</dl></div> };
}

export default function TabsShellDemo() {
  const [tabs, setTabs] = React.useState<TabsState>({ open: ['home', 'asha', 'notes'], active: 'home', beside: 'asha' });
  return (
    <TabsShell
      className="h-[30rem] w-full rounded-[1.75rem]" brand={<span className="font-semibold tracking-tight">Staffroom</span>}
      menu={[{ label: 'Pages', ids: ['home', 'notes'] }, { label: 'People', ids: Object.keys(people) }]}
      page={page} value={tabs} onChange={setTabs}
    />
  );
}
```

Source: https://befui.vercel.app/r/tabs-shell.json (`files[0].content`).

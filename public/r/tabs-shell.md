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
import { FileTextIcon, HomeIcon, UsersIcon } from '@/components/ui/icons';
import { TabsShell, type TabPage, type TabsState } from '@/components/ui/tabs-shell';

const people: Record<string, { name: string; about: string }> = { asha: { name: 'Asha Rao', about: 'Leads the Pune office' }, joel: { name: 'Joel Mathew', about: 'Looks after suppliers' }, zoya: { name: 'Zoya Ali', about: 'New since March' } };
const body = 'p-6 text-sm', link = 'rounded font-medium text-primary outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring';

// `go` opens a page, `beside` opens it next to this one
function page(id: string): TabPage | undefined {
  if (id === 'home') return { label: 'Home', icon: <HomeIcon />, body: (_go, beside) => <div className={body}><h1 className="mb-3 text-xl font-semibold tracking-tight">Team</h1><ul className="grid justify-items-start gap-2">{Object.entries(people).map(([k, p]) => <li key={k}><button type="button" className={link} onClick={() => beside(k)}>{p.name}</button></li>)}</ul></div> };
  if (id === 'notes') return { label: 'Notes', icon: <FileTextIcon />, body: () => <div className={body}><h1 className="mb-3 text-xl font-semibold tracking-tight">Notes</h1><textarea aria-label="Notes" rows={5} placeholder="Type here, switch tabs, come back" className="w-full rounded-xl border bg-transparent p-3 outline-none focus-visible:ring-2 focus-visible:ring-ring" /></div> };
  const p = people[id];
  return p && { label: p.name, icon: <UsersIcon />, body: () => <div className={body}><h1 className="text-xl font-semibold tracking-tight">{p.name}</h1><p className="mt-1 text-muted-foreground">{p.about}</p></div> };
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

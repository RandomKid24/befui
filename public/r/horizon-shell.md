# Horizon shell (`horizon-shell`)

> An app frame without a sidebar. The top is one coloured scene, such as a chart, with the bar floating in it. The page slides up over it, and the figure that matters moves into the bar. Menu items with pages unfold the bar itself. On a phone the menu is at the bottom.

Group: Layout. See it work: https://befui.vercel.app/components/horizon-shell

## When to use it

- App frame: sidebar, top bar and page (no sidebar, a chart behind the top bar). Others for this job: `block:cash-ahead` (a finished screen on it), `shelf-shell` (pages side by side like books, no sidebar), `block:people-shelf` (a finished screen on it), `dial-shell` (the menu is a big wheel), `block:order-wheel` (a finished screen on it).

## Add it

```bash
npx github:RandomKid24/befui add horizon-shell
```

```tsx
import { HorizonShell, onBar } from '@/components/ui/horizon-shell';
```

The file lands in `src/components/ui/horizon-shell.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md), [motion-hooks](https://befui.vercel.app/r/motion-hooks.md).

## Props

### HorizonShell
A frame without a sidebar. The top of the page is one coloured scene from edge to edge, with the bar floating in it. The page slides up over the scene, and once the scene is covered the bar closes around `figure`, so the one number that matters stays in view. Items with pages unfold the bar itself. On a narrow screen the menu is an island at the bottom, in reach of a thumb. `--sky` sets the colour; text on it is white. Give it a height.

- `brand` (required): `{ mark: React.ReactNode; name: string }`
- `nav` (required): `readonly HorizonItem[]`
- `value` (required): `string`. The page you are on, or a page under it
- `onChange` (required): `(id: string) => void`
- `scene` (required): `React.ReactNode`. The top of the page. Leave the first 5rem free for the bar
- `figure`: `React.ReactNode`. Takes the place of the name in the bar once the scene is covered. Keep it short
- `actions`: `React.ReactNode`
- `label`: `string`, default `'Main'`
- `children` (required): `React.ReactNode`
- `className`: `string`

## Types

```ts
interface HorizonItem extends HorizonPage { /** Pages under this one. The bar unfolds to show them. */ pages?: readonly HorizonPage[] }

interface HorizonPage { id: string; label: string; icon?: React.ReactNode; /** One line under the name, such as "9 payments, ₹8.4L". */ about?: React.ReactNode }
```

## Example

```tsx
import * as React from 'react';
import { HorizonShell, onBar } from '@/components/ui/horizon-shell';
import { BellIcon, CalendarDaysIcon, HomeIcon, UsersIcon } from '@/components/ui/icons';

const nav = [
  { id: 'today', label: 'Today', icon: <HomeIcon /> },
  { id: 'guests', label: 'Guests', icon: <UsersIcon />, pages: [{ id: 'arriving', label: 'Arriving', about: '14 today' }, { id: 'staying', label: 'Staying', about: '62 guests' }] },
  { id: 'rooms', label: 'Rooms', icon: <CalendarDaysIcon /> },
];
const nights = [48, 55, 61, 58, 72, 88, 91, 64, 59, 66, 70, 82, 95, 97];
const rows = [['Farah Khan', 'Room 12, 2 nights'], ['Tom Dsouza', 'Room 7, 1 night'], ['Ira Menon', 'Room 21, 5 nights'], ['Sam Bose', 'Room 3, 3 nights'], ['Kiran Pillai', 'Room 16, 1 night'], ['Leena Roy', 'Room 9, 2 nights']];

export default function HorizonShellDemo() {
  const [page, setPage] = React.useState('today'), at = nav.flatMap((n) => [n, ...(n.pages ?? [])]).find((n) => n.id === page)!;
  return (
    <HorizonShell
      className="h-[32rem] w-full rounded-[2rem]" nav={nav} value={page} onChange={setPage} figure="78% full"
      brand={{ mark: <span aria-hidden className="size-7 rounded-full border-[7px] border-white" />, name: 'Harbour Inn' }}
      actions={<button type="button" aria-label="Notifications" className={`grid size-10 place-items-center rounded-full ${onBar}`}><BellIcon className="size-4" /></button>}
      scene={
        <div className="flex h-72 flex-col justify-between px-7 pt-20">
          <div><p className="text-5xl font-semibold tracking-tight">78%</p><p className="mt-1 text-sm">of the rooms are taken tonight</p></div>
          <div aria-hidden className="flex h-28 items-end gap-1.5">{nights.map((n, i) => <span key={i} className={`flex-1 rounded-t-lg ${i === 11 ? 'bg-white' : 'bg-white/25'}`} style={{ height: `${n}%` }} />)}</div>
        </div>
      }
    >
      <h1 className="mb-2 text-lg font-semibold tracking-tight">{at.label}</h1>
      <ul className="divide-y text-sm">{rows.map(([who, what]) => <li key={who} className="flex justify-between gap-4 py-3"><span className="font-medium">{who}</span><span className="text-muted-foreground">{what}</span></li>)}</ul>
    </HorizonShell>
  );
}
```

Source: https://befui.vercel.app/r/horizon-shell.json (`files[0].content`).

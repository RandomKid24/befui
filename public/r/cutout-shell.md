# Cutout shell (`cutout-shell`)

> An app frame where the page is cut out of a dark frame. The menu item you are on is part of the page and slides along when you switch, and the top corner makes room for your buttons. The menu folds, and on a phone it becomes a bar under the page. The same cut works on the corner of any card.

Group: Layout. See it work: https://befui.vercel.app/components/cutout-shell

## When to use it

- App frame: sidebar, top bar and page (dark sidebar, the page is cut out of the frame). Others for this job: `block:sales-home` (a finished screen on it), `tabs-shell` (records as tabs, two side by side, for ERP), `block:office-desk` (a finished screen on it), `horizon-shell` (no sidebar, a chart behind the top bar), `block:cash-ahead` (a finished screen on it).

## Add it

```bash
npx github:RandomKid24/befui add cutout-shell
```

```tsx
import { Cut, CutoutShell, onFrame } from '@/components/ui/cutout-shell';
```

The file lands in `src/components/ui/cutout-shell.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md), [motion-hooks](https://befui.vercel.app/r/motion-hooks.md).

## Props

### Cut
Takes a bite out of the top corner of its parent and puts its children there. `of` is the colour behind the parent, `r` the size of the curves. The parent needs `relative`. Good for one round button in the corner of a card.

- `children` (required): `React.ReactNode`
- `of`: `string`, default `'var(--sheet, var(--background))'`
- `r`: `string`, default `'1.25rem'`
- `className`: `string`

### CutoutShell
A page cut out of a dark frame. The menu item you are on is part of the page: it flows into it with round corners and slides along when you switch. The top bar is no bar, it is the title of the page and one corner taken out for your buttons. On a narrow screen the menu becomes a bar under the page. `--frame` and `--sheet` set the two colours. Give the parent a height, or pass `className="h-dvh"`.

- `brand` (required): `{ mark: React.ReactNode; name: string }`. A mark of about 2rem, and the name beside it. The name goes when the menu is folded
- `nav` (required): `readonly CutoutItem[]`
- `value` (required): `string`
- `onChange` (required): `(id: string) => void`
- `title` (required): `React.ReactNode`
- `note`: `React.ReactNode`. One line under the title
- `actions`: `React.ReactNode`. Goes into the corner. Use `onFrame` for the colours
- `foot`: `React.ReactNode`. Under the menu, hidden when it is folded and on narrow screens
- `label`: `string`, default `'Main'`. Accessible name of the menu
- `children` (required): `React.ReactNode`
- `className`: `string`

## Types

```ts
interface CutoutItem { id: string; label: string; icon: React.ReactNode; count?: number }
```

## Example

```tsx
import * as React from 'react';
import { Avatar } from '@/components/ui/avatar';
import { Cut, CutoutShell, onFrame } from '@/components/ui/cutout-shell';
import { ArrowUpRightIcon, BellIcon, BoxIcon, HomeIcon, TruckIcon, UsersIcon } from '@/components/ui/icons';

const nav = [
  { id: 'home', label: 'Home', icon: <HomeIcon /> },
  { id: 'parcels', label: 'Parcels', icon: <BoxIcon />, count: 12 },
  { id: 'vans', label: 'Vans', icon: <TruckIcon /> },
  { id: 'people', label: 'People', icon: <UsersIcon /> },
];

export default function CutoutShellDemo() {
  const [page, setPage] = React.useState('parcels');
  return (
    <CutoutShell
      className="h-[30rem] w-full rounded-[2rem]" nav={nav} value={page} onChange={setPage}
      brand={{ mark: <span className="grid size-8 place-items-center rounded-xl bg-white text-sm font-bold text-[#0b1229]">P</span>, name: 'Parcelry' }}
      title={nav.find((n) => n.id === page)!.label} note="Switch the page and watch the menu."
      actions={<><button type="button" aria-label="Notifications" className={`grid size-10 place-items-center rounded-full ${onFrame}`}><BellIcon className="size-4" /></button><Avatar name="Tara Lobo" size="md" className="bg-white" /></>}
    >
      <div className="grid gap-4 @xl/page:grid-cols-2">
        {[['On the road', '84'], ['Delivered today', '216']].map(([name, value]) => (
          <section key={name} className="relative rounded-[1.75rem] bg-secondary p-5">
            <Cut><button type="button" aria-label={`Open ${name}`} className="grid size-11 place-items-center rounded-full bg-primary text-primary-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"><ArrowUpRightIcon className="size-5" /></button></Cut>
            <p className="text-sm">{name}</p><p className="mt-10 text-4xl font-semibold tracking-tight tabular-nums">{value}</p>
          </section>
        ))}
      </div>
    </CutoutShell>
  );
}
```

Source: https://befui.vercel.app/r/cutout-shell.json (`files[0].content`).

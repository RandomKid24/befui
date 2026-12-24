# Shelf shell (`shelf-shell`)

> An app frame where the pages stand side by side like books. The closed ones show their name and their number on a coloured spine, and the one you press opens where it stands. There is no sidebar: the closed pages are the menu. On a phone they lie on top of each other.

Group: Layout. See it work: https://befui.vercel.app/components/shelf-shell

## When to use it

- App frame: sidebar, top bar and page (pages side by side like books, no sidebar). Others for this job: `block:people-shelf` (a finished screen on it), `dial-shell` (the menu is a big wheel), `block:order-wheel` (a finished screen on it), `flood-shell` (the page is the progress bar), `block:goal-flood` (a finished screen on it).

## Add it

```bash
npx github:RandomKid24/befui add shelf-shell
```

```tsx
import { ShelfShell } from '@/components/ui/shelf-shell';
```

The file lands in `src/components/ui/shelf-shell.tsx`.

## Props

### ShelfShell
Pages stand side by side like books on a shelf. The closed ones show their name and their number on the spine; press one and it opens where it stands. There is no sidebar: the closed pages are the menu, on both sides of the open one. On a narrow screen they lie on top of each other. Three to six pages. Give it a height.

- `brand` (required): `React.ReactNode`
- `pages` (required): `readonly ShelfPage[]`
- `value` (required): `string`
- `onChange` (required): `(id: string) => void`
- `actions`: `React.ReactNode`
- `className`: `string`

## Types

```ts
interface ShelfPage { id: string; label: string; /** The one number of this page. It stays in view while the page is closed, so keep it short. */ figure?: React.ReactNode; /** One line under the title. */ note?: React.ReactNode; /** Beside the title. */ actions?: React.ReactNode; body: React.ReactNode }
```

## Example

```tsx
import * as React from 'react';
import { ShelfShell } from '@/components/ui/shelf-shell';

const pages = [
  { id: 'today', label: 'Today', figure: 9, note: 'Guests who arrive', body: <Rows rows={[['Farah Khan', '2 nights'], ['Tom Dsouza', '1 night'], ['Ira Menon', '5 nights'], ['Sam Bose', '3 nights']]} /> },
  { id: 'rooms', label: 'Rooms', figure: '78%', note: 'Taken tonight', body: <p className="text-8xl font-semibold tracking-[-0.05em]">62<span className="ms-3 text-base font-normal tracking-normal text-muted-foreground">of 80 rooms</span></p> },
  { id: 'clean', label: 'To clean', figure: 14, note: 'Before 3 pm', body: <Rows rows={[['Room 12', 'Second floor'], ['Room 7', 'First floor'], ['Room 21', 'Third floor']]} /> },
  { id: 'bills', label: 'Bills', figure: 3, note: 'Not paid yet', body: <Rows rows={[['Fresh linen', '₹18,400'], ['Garden', '₹6,200'], ['Lift service', '₹11,000']]} /> },
];

function Rows({ rows }: { rows: readonly (readonly [string, string])[] }) {
  return <ul>{rows.map(([a, b]) => <li key={a} className="flex justify-between border-t py-3.5 text-sm"><span className="font-medium">{a}</span><span className="text-muted-foreground">{b}</span></li>)}</ul>;
}

export default function ShelfShellDemo() {
  const [page, setPage] = React.useState('today');
  return <ShelfShell className="h-[32rem] w-full rounded-[2rem]" brand={<span className="text-lg font-semibold tracking-tight">Harbour Inn</span>} pages={pages} value={page} onChange={setPage} />;
}
```

Source: https://befui.vercel.app/r/shelf-shell.json (`files[0].content`).

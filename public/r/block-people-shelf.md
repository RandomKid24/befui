# People shelf (`block:people-shelf`)

> Five pages stand side by side like books, each with its number on the spine: who is here, who is off, who you are hiring, what you pay and what there is to celebrate. Press a spine and it opens where it stands. Say yes to a holiday and the calendar and the numbers follow.

A whole screen, App layouts. See it work: https://befui.vercel.app/dashboards/people-shelf

## When to use it

- App frame: sidebar, top bar and page (a finished screen on it). Others for this job: `dial-shell` (the menu is a big wheel), `block:order-wheel` (a finished screen on it), `flood-shell` (the page is the progress bar), `block:admin-shell` (plain), `block:top-nav-layout` (plain, no sidebar).
- People and HR (start here: who is here, time off, hiring, pay). Others for this job: `block:employee-directory`, `block:leave-approvals`, `block:leave-request-form`, `block:new-hire-form`, `block:reorg-planner` (try a new structure).

## Add it

```bash
npx github:RandomKid24/befui add block:people-shelf
```

```tsx
import PeopleShelf from '@/blocks/people-shelf';

<PeopleShelf />
```

The file lands in `src/blocks/people-shelf.tsx`. It comes with: [avatar](https://befui.vercel.app/r/avatar.md), [button](https://befui.vercel.app/r/button.md), [format](https://befui.vercel.app/r/format.md), [icons](https://befui.vercel.app/r/icons.md), [shelf-shell](https://befui.vercel.app/r/shelf-shell.md), [theme-toggle](https://befui.vercel.app/r/theme-toggle.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

## Props

### PeopleShelf
The people of a company on one shelf: who is here, who is off, who you are hiring, what you pay and what there is to celebrate.

- `data`: `PeopleShelfData`
- `page`: `string`, default `'here'`
- `onNavigate`: `(page: string) => void`
- `onAct`: `(act: PeopleShelfAct) => void`
- `className`: `string`, default `'h-[max(40rem,min(58rem,100dvh-2.5rem))] rounded-[2rem]'`

## Types

```ts
interface PeopleShelfData {
  name: string; user: string; today: string; payday: string;
  people: readonly ShelfPerson[]; leave: readonly ShelfLeave[];
  /** How many people are at each step: applied, talked to, trial day, offer. */
  roles: readonly { title: string; team: string; steps: readonly [number, number, number, number] }[];
  pay: readonly { team: string; amount: number }[];
  moments: readonly { person: string; day: string; what: string }[];
}

interface ShelfPerson { id: string; name: string; team: string; /** When they came in today, '09:10'. */ came?: string; /** Why they are not here. */ away?: string }

interface ShelfLeave { id: string; person: string; from: string; to: string; kind: string; /** Still waits for a yes. */ asked?: boolean }

type PeopleShelfAct = { kind: 'leave'; id: string; yes: boolean };
```

## Functions

- `demoData(today: string): PeopleShelfData`

Source: https://befui.vercel.app/r/block-people-shelf.json (`files[0].content`).

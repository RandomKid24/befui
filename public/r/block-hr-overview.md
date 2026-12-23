# HR (`block:hr-overview`)

> The first screen for whoever looks after people. Two weeks of who is away, with how many are left each day, and for every leave request how thin the team would get. Also late days, papers that end and open roles.

A whole screen, Daily work. See it work: https://befui.vercel.app/dashboards/hr-overview

## When to use it

- People and HR (start here: who is away, leave, papers). Others for this job: `block:people-wall` (the whole team as tiles), `block:hrms-overview`, `block:employee-directory`, `block:leave-approvals`, `block:leave-request-form`.

## Add it

```bash
npx github:RandomKid24/befui add block:hr-overview
```

```tsx
import HrOverview from '@/blocks/hr-overview';

<HrOverview />
```

The file lands in `src/blocks/hr-overview.tsx`. It comes with: [format](https://befui.vercel.app/r/format.md), [select](https://befui.vercel.app/r/select.md), [work-screen](https://befui.vercel.app/r/work-screen.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

## Props

### HrOverview
The first screen for whoever looks after people. Wants people, leave, late days, papers with an end and open roles, and works out who is here, which leave leaves a team thin and what runs out. `onAct` is called when leave is decided, someone was called or a paper renewed; give back new `staff` when it is saved.

- `staff`: `Staff`, default `DEMO`
- `today`: `string`, default `TODAY`
- `atLeast`: `number`, default `0.6`
- `onAct`: `(act: Act, id: string) => void`

## Types

```ts
interface Staff { people: Person[]; leave: Leave[]; misses: Miss[]; papers: Paper[]; roles: Role[] }

interface Person { id: string; name: string; team: string }

interface Leave { id: string; person: string; kind: string; from: string; to: string; asked?: boolean }

interface Miss { id: string; person: string; day: string; at?: string }

interface Paper { id: string; person: string; what: string; until: string }

interface Role { id: string; title: string; team: string; since: string; people: number }

type Act = 'approve' | 'refuse' | 'call' | 'renew';
```

## Functions

- `thinnest(l: Leave, staff: Pick<Staff, 'people' | 'leave'>)`: The day in this leave when the fewest of the same team are left, counting it as approved. Other requests are not counted.

Source: https://befui.vercel.app/r/block-hr-overview.json (`files[0].content`).

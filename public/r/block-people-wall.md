# People wall (`block:people-wall`)

> Leave requests on a wall of solid colour. Pick one and every team shows who would be missing, day by day; if a team falls short, it finds the next dates that work and offers those instead.

A whole screen, Teams. See it work: https://befui.vercel.app/dashboards/people-wall

## When to use it

- People and HR (the whole team as tiles). Others for this job: `block:hrms-overview`, `block:employee-directory`, `block:leave-approvals`, `block:leave-request-form`, `block:new-hire-form`.

## Add it

```bash
npx github:RandomKid24/befui add block:people-wall
```

```tsx
import PeopleWall from '@/blocks/people-wall';

<PeopleWall />
```

The file lands in `src/blocks/people-wall.tsx`. It comes with: [avatar](https://befui.vercel.app/r/avatar.md), [button](https://befui.vercel.app/r/button.md), [floating-stage](https://befui.vercel.app/r/floating-stage.md), [format](https://befui.vercel.app/r/format.md), [icons](https://befui.vercel.app/r/icons.md), [toast](https://befui.vercel.app/r/toast.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

## Props

### PeopleWall
Two weeks of who is in. Wants the teams, the leave that is agreed and the leave that waits for an answer; it finds the days that go wrong and the first dates that fit.

- `teams`: `Team[]`, default `TEAMS`
- `booked`: `Leave[]`, default `BOOKED`
- `asks`: `Leave[]`, default `ASKS`
- `monday`: `string`, default `MONDAY`. The first day shown, a Monday (yyyy-mm-dd)
- `onAnswer`: `(leave: Leave, yes: boolean) => void`. Someone got a yes. `leave.from` is another day than asked for when other dates were offered. `yes` is false when it is undone

## Types

```ts
type Team = { id: string; size: number; need: number };

type Leave = { id?: string; who: string; team: string; from: number; days: number; why: string };
```

## Functions

- `lacking(leaves: Leave[], team: Team, day: number)`: How many people a team lacks on a day. 0 means it can run.
- `nextFit(leaves: Leave[], ask: Leave, team: Team)`: The first day, from the one asked for, on which this leave can start with the team covered all the way.

Source: https://befui.vercel.app/r/block-people-wall.json (`files[0].content`).

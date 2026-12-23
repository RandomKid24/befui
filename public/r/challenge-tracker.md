# Challenge tracker (`challenge-tracker`)

> A day-by-day challenge such as a no-spend month: numbered day grid, current and best streak, money saved and a check-in with undo.

Group: Planning. See it work: https://befui.vercel.app/#/components/challenge-tracker

## When to use it

- Plan people and work (a day-by-day goal). Others for this job: `shift-roster` (a week of shifts, people by days), `gantt`, `swimlane-timeline` (bookings per person or machine), `roadmap-timeline`, `kanban` (cards in columns).

## Add it

```bash
npx github:RandomKid24/befui add challenge-tracker
```

```tsx
import { ChallengeTracker, challengeStats } from '@/components/ui/challenge-tracker';
```

The file lands in `src/components/ui/challenge-tracker.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [format](https://befui.vercel.app/r/format.md), [icons](https://befui.vercel.app/r/icons.md).

## Props

### ChallengeTracker
A day-by-day challenge: a numbered grid, streaks, money saved and a check-in for today.

- `title` (required): `string`
- `days` (required): `(ChallengeDay | undefined)[]`. One entry per day of the challenge; leave undefined until checked in
- `today` (required): `number`. Today's day number, starting at 1
- `onCheckIn` (required): `(result: ChallengeDay | undefined) => void`. Called with undefined to undo today's check-in
- `savedPerDay`: `number`. Shows money saved: this much for every day kept
- `currency`: `string`
- `locale`: `string`
- `className`: `string`

## Types

```ts
type ChallengeDay = 'kept' | 'missed';
```

## Functions

- `challengeStats(days: (ChallengeDay | undefined)[], today: number)`: Current run ending today (or yesterday, if today is not checked in yet), the longest run, and days kept.

## Example

```tsx
import * as React from 'react';
import { ChallengeTracker, type ChallengeDay } from '@/components/ui/challenge-tracker';

// Demo data
const start: (ChallengeDay | undefined)[] = Array.from({ length: 30 }, (_, i) => (i === 4 ? 'missed' : i < 16 ? 'kept' : undefined));

export default function ChallengeTrackerDemo() {
  const [days, setDays] = React.useState(start);
  return <ChallengeTracker title="No-spend month" days={days} today={17} savedPerDay={450} onCheckIn={(r) => setDays((d) => d.map((v, i) => (i === 16 ? r : v)))} />;
}
```

## Without React

- HTML and htmx: `<bef-challenge-tracker>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/challenge-tracker.json

Source: https://befui.vercel.app/r/challenge-tracker.json (`files[0].content`).

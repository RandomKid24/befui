# Shift roster (`shift-roster`)

> A week of shifts, people down and days across. Drag to place a shift; it checks rest between shifts, leave and contract hours, and shows which days are still short.

Group: Planning. See it work: https://befui.vercel.app/#/components/shift-roster

## When to use it

- Plan people and work (a week of shifts, people by days). Others for this job: `gantt`, `swimlane-timeline` (bookings per person or machine), `roadmap-timeline`, `kanban` (cards in columns), `orderlane-kanban` (columns in groups).

## Add it

```bash
npx github:RandomKid24/befui add shift-roster
```

```tsx
import { ShiftRoster, rosterProblems } from '@/components/ui/shift-roster';
```

The file lands in `src/components/ui/shift-roster.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### ShiftRoster
A week of shifts, people down and days across. Pick a shift, then click or drag over the days; on a keyboard, move with the arrows and press the shift's number. It checks rest time, leave and contract hours as you go, and the rows below say where a day is still short.

- `people` (required): `RosterPerson[]`
- `days` (required): `string[]`
- `shifts` (required): `RosterShift[]`
- `value` (required): `Roster`
- `onValueChange` (required): `(next: Roster) => void`
- `minRest`: `number`, default `11`. Hours someone must have between two shifts
- `label`: `string`, default `'Shifts'`
- `className`: `string`

## Types

```ts
interface RosterPerson { id: string; name: string; role?: string; /** Contract hours a week. Over this is flagged. */ maxHours?: number; /** Days (as given in `days`) they cannot work. */ off?: string[] }

interface RosterShift {
  id: string;
  name: string;
  /** Hours from midnight. A night shift ends past 24, such as 22 to 30. */
  start: number;
  end: number;
  /** How many people each day needs. */
  need: number;
}

type Roster = Record<string, string>;
```

## Functions

- `rosterProblems(person: RosterPerson, days: string[], shifts: RosterShift[], roster: Roster, minRest = 11): Record<string, string>`: Everything wrong with one person's week, by day: too little rest between shifts, or a shift on a day off.

## Example

```tsx
import * as React from 'react';
import { ShiftRoster, type Roster } from '@/components/ui/shift-roster';

const DAYS = ['Mon 5', 'Tue 6', 'Wed 7', 'Thu 8', 'Fri 9', 'Sat 10', 'Sun 11'];
const SHIFTS = [
  { id: 'day', name: 'Day', start: 7, end: 15, need: 2 },
  { id: 'late', name: 'Late', start: 14, end: 22, need: 1 },
  { id: 'night', name: 'Night', start: 22, end: 31, need: 1 },
];
const PEOPLE = [
  { id: 'asha', name: 'Asha Verma', role: 'Lead', maxHours: 40 },
  { id: 'joel', name: 'Joel Mathew', role: 'Cook', maxHours: 40, off: ['Sat 10', 'Sun 11'] },
  { id: 'zoya', name: 'Zoya Khan', role: 'Cook', maxHours: 24 },
  { id: 'ravi', name: 'Ravi Menon', role: 'Porter', maxHours: 45 },
];
const PLAN: Record<string, string[]> = {
  asha: ['day', 'day', 'day', 'day', 'day', '', ''],
  joel: ['late', 'late', 'day', 'late', '', '', ''],
  zoya: ['', 'day', '', 'day', 'late', '', ''],
  ravi: ['night', 'night', 'night', 'night', 'night', '', ''],
};
const START: Roster = Object.fromEntries(Object.entries(PLAN).flatMap(([who, week]) => week.flatMap((s, i) => (s ? [[`${who}:${DAYS[i]}`, s]] : []))));

export default function ShiftRosterDemo() {
  const [roster, setRoster] = React.useState(START);
  return <ShiftRoster label="Kitchen, 5 to 11 January" people={PEOPLE} days={DAYS} shifts={SHIFTS} value={roster} onValueChange={setRoster} className="w-full" />;
}
```

## Without React

- HTML and htmx: `<bef-shift-roster>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/shift-roster.json
- Flutter: `BefRosterPerson`, `BefShift`, `BefShiftRoster`, added with `npx github:RandomKid24/befui add shift-roster --flutter`

Source: https://befui.vercel.app/r/shift-roster.json (`files[0].content`).

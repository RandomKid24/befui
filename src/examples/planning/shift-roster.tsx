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

# Gantt chart (`gantt`)

> Schedule view with a bar per task, progress fill, weekend shading and a today line.

Group: Planning. See it work: https://befui.vercel.app/#/components/gantt

## When to use it

- Shows: Tasks as bars on a calendar, so you see when each starts, ends and overlaps.
- Read it: Each row is a task. The bar runs from its start to its end date. The filled part is progress. The vertical line is today.
- Use it for: Project plans, roadmaps, team schedules.
- Skip it when: Tasks without dates, or very large plans (use a roadmap board).

## Add it

```bash
npx github:RandomKid24/befui add gantt
```

```tsx
import { Gantt } from '@/components/ui/gantt';
```

The file lands in `src/components/ui/gantt.tsx`.

## Props

### Gantt
Schedule view: one bar per task across a day or week grid, with progress, a today line and a hover readout. Read-only. `dayWidth` is pixels per day; scrolls sideways when the range is long.

- `tasks` (required): `GanttTask[]`
- `dayWidth`: `number`, default `28`
- `className`: `string`

## Types

```ts
interface GanttTask {
  id: string;
  name: string;
  start: string; // yyyy-mm-dd
  end: string; // yyyy-mm-dd, inclusive
  /** 0 to 100. */
  progress?: number;
  owner?: string;
  tone?: 'primary' | 'success' | 'warning' | 'danger' | 'info';
}
```

## Example

```tsx
import { Gantt, type GanttTask } from '@/components/ui/gantt';

const d = (offset: number) => { const t = new Date(); t.setDate(t.getDate() + offset); return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`; };

const tasks: GanttTask[] = [
  { id: '1', name: 'Discovery', owner: 'Isha Nair', start: d(-10), end: d(-4), progress: 100, tone: 'success' },
  { id: '2', name: 'Design system', owner: 'Diya Rao', start: d(-6), end: d(3), progress: 70, tone: 'info' },
  { id: '3', name: 'Backend APIs', owner: 'Rohan Das', start: d(-3), end: d(9), progress: 40 },
  { id: '4', name: 'Frontend build', owner: 'Aarav Mehta', start: d(1), end: d(14), progress: 10 },
  { id: '5', name: 'QA and fixes', owner: 'Vikram Joshi', start: d(10), end: d(18), progress: 0, tone: 'warning' },
  { id: '6', name: 'Launch', owner: 'Meera Iyer', start: d(19), end: d(21), progress: 0, tone: 'danger' },
];

export default function GanttDemo() {
  return <Gantt tasks={tasks} />;
}
```

## Without React

- HTML and htmx: `<bef-gantt>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/gantt.json

Source: https://befui.vercel.app/r/gantt.json (`files[0].content`).

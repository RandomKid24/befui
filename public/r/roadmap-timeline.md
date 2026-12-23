# Roadmap timeline (`roadmap-timeline`)

> A light roadmap: one bar per item along a month axis, coloured by group, with progress inside and a line for today.

Group: Planning. See it work: https://befui.vercel.app/#/components/roadmap-timeline

## When to use it

- Shows: One bar per item along a month axis showing when it starts and ends.
- Read it: Bar length is duration, colour is the group, the darker fill inside is progress, and the red line is today. Bars to the left of the line should be finishing or done.
- Use it for: Product and project roadmaps, a quarter plan, release schedules.
- Skip it when: Tasks with dependencies or hours of effort. Use the Gantt.

## Add it

```bash
npx github:RandomKid24/befui add roadmap-timeline
```

```tsx
import { RoadmapTimeline } from '@/components/ui/roadmap-timeline';
```

The file lands in `src/components/ui/roadmap-timeline.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### RoadmapTimeline
A light roadmap: one bar per item along a month axis, coloured by group, with optional progress filled inside and a line for today. Lighter than the Gantt (no dependencies, no dragging): use it to show what is planned when. Bars slide in on scroll.

- `items` (required): `RoadmapItem[]`
- `today`: `Date`, default `new Date()`
- `className`: `string`

## Types

```ts
interface RoadmapItem {
  label: string;
  /** Start and end as dates or ISO strings. */
  start: Date | string;
  end: Date | string;
  /** Group name, shown as a small caption and used for the colour. */
  group?: string;
  /** 0 to 100, filled darker inside the bar. */
  progress?: number;
}
```

## Example

```tsx
import { RoadmapTimeline } from '@/components/ui/roadmap-timeline';

export default function RoadmapTimelineDemo() {
  return (
    <RoadmapTimeline
      className="w-[42rem] max-w-full"
      today={new Date('2026-10-21')}
      items={[
        { label: 'Payroll 2.0', group: 'Product', start: '2026-09-01', end: '2026-10-31', progress: 80 },
        { label: 'Mobile app beta', group: 'Mobile', start: '2026-10-05', end: '2026-12-15', progress: 35 },
        { label: 'SOC 2 audit', group: 'Security', start: '2026-10-15', end: '2026-12-05', progress: 20 },
        { label: 'Self-serve billing', group: 'Product', start: '2026-11-01', end: '2027-01-20' },
        { label: 'Hiring plan Q1', group: 'People', start: '2026-11-10', end: '2026-12-20' },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-roadmap-timeline>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/roadmap-timeline.json

Source: https://befui.vercel.app/r/roadmap-timeline.json (`files[0].content`).

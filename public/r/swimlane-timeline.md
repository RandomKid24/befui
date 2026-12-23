# Swimlane timeline (`swimlane-timeline`)

> Rows for people, teams or machines with bars on a shared day axis. Overlapping bars stack; a line marks today.

Group: Planning. See it work: https://befui.vercel.app/#/components/swimlane-timeline

## When to use it

- Shows: A row per person, team or machine, with bars along a shared date axis.
- Read it: Bar length is how long it lasts and its position is when. Bars that overlap in the same row are stacked. The red line is today.
- Use it for: Who is doing what this month, resource planning, shift cover.
- Skip it when: Work with dependencies or effort in hours. Use the Gantt.

## Add it

```bash
npx github:RandomKid24/befui add swimlane-timeline
```

```tsx
import { SwimlaneTimeline } from '@/components/ui/swimlane-timeline';
```

The file lands in `src/components/ui/swimlane-timeline.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### SwimlaneTimeline
Rows for people, teams or machines with bars along a shared day axis: who is doing what, and when. Bars inside a row that overlap are stacked so none hides another. A line marks today. Bars slide open from their start on scroll.

- `lanes` (required): `Swimlane[]`
- `today`: `Date | null`, default `new Date()`. Where to draw the today line. Pass `null` to hide it
- `className`: `string`

## Types

```ts
interface Swimlane { name: string; items: SwimlaneItem[] }

interface SwimlaneItem {
  label: string;
  /** Anything `new Date()` reads, such as `2026-10-05`. */
  start: string;
  end: string;
  /** Index into `tones`. */
  tone?: number;
}
```

## Example

```tsx
import { SwimlaneTimeline } from '@/components/ui/swimlane-timeline';

export default function SwimlaneTimelineDemo() {
  return (
    <SwimlaneTimeline
      className="w-[48rem] max-w-full"
      today={new Date('2026-10-14')}
      lanes={[
        { name: 'Aarav', items: [{ label: 'Auth rewrite', start: '2026-10-01', end: '2026-10-09' }, { label: 'Rate limits', start: '2026-10-12', end: '2026-10-20', tone: 1 }] },
        { name: 'Diya', items: [{ label: 'Onboarding design', start: '2026-10-02', end: '2026-10-13', tone: 2 }, { label: 'Design review', start: '2026-10-10', end: '2026-10-15', tone: 3 }] },
        { name: 'Kabir', items: [{ label: 'Pricing page', start: '2026-10-05', end: '2026-10-11' }, { label: 'Launch prep', start: '2026-10-14', end: '2026-10-24', tone: 1 }] },
        { name: 'Meera', items: [{ label: 'Hiring loop', start: '2026-10-01', end: '2026-10-24', tone: 3 }] },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-swimlane-timeline>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/swimlane-timeline.json

Source: https://befui.vercel.app/r/swimlane-timeline.json (`files[0].content`).

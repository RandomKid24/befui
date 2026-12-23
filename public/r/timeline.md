# Timeline (`timeline`)

> Vertical activity feed with tone-colored markers.

Group: Display. See it work: https://befui.vercel.app/#/components/timeline

## When to use it

- History and audit. Others for this job: `activity-feed`, `audit-log` (one row per event), `audit-log-pro` (for daily use), `audit-log-detail` (list and detail), `audit-log-terminal`.

## Add it

```bash
npx github:RandomKid24/befui add timeline
```

```tsx
import { Timeline } from '@/components/ui/timeline';
```

The file lands in `src/components/ui/timeline.tsx`.

## Props

### Timeline

- `items` (required): `TimelineItem[]`
- `className`: `string`

## Types

```ts
interface TimelineItem {
  title: string;
  description?: string;
  time?: string;
  icon?: React.ReactNode;
  tone?: 'default' | 'success' | 'warning' | 'danger' | 'info';
}
```

## Example

```tsx
import { CheckIcon, FileIcon, UserPlusIcon, XIcon } from '@/components/ui/icons';
import { Timeline } from '@/components/ui/timeline';

export default function TimelineDemo() {
  return (
    <Timeline
      className="w-full max-w-sm"
      items={[
        { title: 'Offer accepted', description: 'Signed digitally by the candidate.', time: '2h ago', tone: 'success', icon: <CheckIcon /> },
        { title: 'Documents uploaded', time: 'Yesterday', tone: 'info', icon: <FileIcon /> },
        { title: 'Background check failed', description: 'Address could not be verified.', time: 'Mon', tone: 'danger', icon: <XIcon /> },
        { title: 'Application received', time: 'Last week', icon: <UserPlusIcon /> },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-timeline>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/timeline.json
- Flutter: `BefTimelineItem`, `BefTimeline`, added with `npx github:RandomKid24/befui add timeline --flutter`

Source: https://befui.vercel.app/r/timeline.json (`files[0].content`).

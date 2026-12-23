# Activity feed (`activity-feed`)

> Who did what and when, grouped under Today and Yesterday, with live relative times and an optional quoted detail.

Group: Display. See it work: https://befui.vercel.app/#/components/activity-feed

## When to use it

- History and audit. Others for this job: `audit-log` (one row per event), `audit-log-pro` (for daily use), `audit-log-detail` (list and detail), `audit-log-terminal`, `audit-timeline`.

## Add it

```bash
npx github:RandomKid24/befui add activity-feed
```

```tsx
import { ActivityFeed } from '@/components/ui/activity-feed';
```

The file lands in `src/components/ui/activity-feed.tsx`. It comes with: [avatar](https://befui.vercel.app/r/avatar.md), [relative-time](https://befui.vercel.app/r/relative-time.md).

## Props

### ActivityFeed
Who did what and when, grouped under Today / Yesterday / date headings. Pass items newest first.

- `items` (required): `Activity[]`
- `className`: `string`

## Types

```ts
interface Activity {
  id: string;
  actor: string;
  avatar?: string;
  /** What happened, e.g. `moved` — the target follows it in bold. */
  action: React.ReactNode;
  target?: React.ReactNode;
  at: Date | string | number;
  /** Quoted comment, file chip or anything else shown under the line. */
  detail?: React.ReactNode;
  /** Small icon on the avatar corner. */
  icon?: React.ReactNode;
}
```

## Example

```tsx
import { FileIcon, GitMergeIcon, MessageSquareIcon, UserPlusIcon } from '@/components/ui/icons';
import { ActivityFeed, type Activity } from '@/components/ui/activity-feed';

const h = 3600000;
const items: Activity[] = [
  { id: '1', actor: 'Aarav Mehta', action: 'commented on', target: 'Leave policy 2025', at: Date.now() - 0.2 * h, icon: <MessageSquareIcon />, detail: '“Carry-forward cap should be 12 days, not 10. Checked with Finance.”' },
  { id: '2', actor: 'Diya Rao', action: 'uploaded', target: 'offer-letter-v3.pdf', at: Date.now() - 2 * h, icon: <FileIcon />, detail: '248 KB · PDF' },
  { id: '3', actor: 'Isha Nair', action: 'added', target: 'Kabir Shah to Engineering', at: Date.now() - 5 * h, icon: <UserPlusIcon /> },
  { id: '4', actor: 'Rohan Das', action: 'merged', target: 'Payroll export fixes', at: Date.now() - 27 * h, icon: <GitMergeIcon /> },
  { id: '5', actor: 'Meera Iyer', action: 'approved', target: 'September expense report', at: Date.now() - 30 * h },
  { id: '6', actor: 'Vikram Joshi', action: 'closed', target: 'Duplicate employee IDs', at: Date.now() - 100 * h },
];

export default function ActivityFeedDemo() {
  return <ActivityFeed className="w-full max-w-md" items={items} />;
}
```

## Without React

- HTML and htmx: `<bef-activity-feed>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/activity-feed.json
- Flutter: `BefActivity`, `BefActivityFeed`, added with `npx github:RandomKid24/befui add activity-feed --flutter`

Source: https://befui.vercel.app/r/activity-feed.json (`files[0].content`).

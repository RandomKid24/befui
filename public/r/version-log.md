# Version log (`version-log`)

> Animated version history: the rail draws and dots pop as releases scroll in, entries slide in one by one, releases fold open, with a version jump strip and a kind filter.

Group: Display. See it work: https://befui.vercel.app/#/components/version-log

## When to use it

- History and audit. Others for this job: `timeline`, `activity-feed`, `audit-log` (one row per event), `audit-log-pro` (for daily use), `audit-log-detail` (list and detail).

## Add it

```bash
npx github:RandomKid24/befui add version-log
```

```tsx
import { VersionLog } from '@/components/ui/version-log';
```

The file lands in `src/components/ui/version-log.tsx`. It comes with: [badge](https://befui.vercel.app/r/badge.md), [icons](https://befui.vercel.app/r/icons.md), [segmented](https://befui.vercel.app/r/segmented.md).

## Props

### VersionLog
Animated version history. The rail draws and the dots pop as each release scrolls in, entries slide in one after another, and releases fold open and closed. A filter narrows to added, changed, fixed or removed, and a version strip jumps between releases. `openCount` releases start open (the newest first). Motion is off for people who prefer reduced motion.

- `releases` (required): `VersionRelease[]`
- `openCount`: `number`, default `2`
- `showFilter`: `boolean`, default `true`
- `className`: `string`

## Types

```ts
interface VersionRelease {
  version: string;
  /** ISO date (2026-10-08) is formatted for you; any other string is shown as is. */
  date: string;
  title?: string;
  entries: VersionEntry[];
}

interface VersionEntry {
  kind: VersionKind;
  text: React.ReactNode;
  /** Anything shown under the text: chips, links, a screenshot. */
  extra?: React.ReactNode;
}

type VersionKind = 'added' | 'changed' | 'fixed' | 'removed';
```

## Example

```tsx
import { Badge } from '@/components/ui/badge';
import { VersionLog, type VersionRelease } from '@/components/ui/version-log';

const releases: VersionRelease[] = [
  {
    version: '2.1.0', date: '2026-10-08', title: 'Boards and reports',
    entries: [
      { kind: 'added', text: 'Kanban board with keyboard moves.', extra: <div className="flex gap-1.5"><Badge variant="outline">kanban</Badge><Badge variant="outline">sortable-list</Badge></div> },
      { kind: 'added', text: 'Reports table block with a details drawer.' },
      { kind: 'changed', text: 'Data table rows can be clicked and have an actions menu.' },
      { kind: 'fixed', text: 'Combobox kept the old highlight after filtering.' },
    ],
  },
  {
    version: '2.0.0', date: '2026-09-21', title: 'New icon set',
    entries: [
      { kind: 'added', text: '94 hand-drawn icons with an optional draw animation.' },
      { kind: 'changed', text: 'Every component now uses the built-in icons.' },
      { kind: 'removed', text: 'The lucide-react dependency.' },
    ],
  },
  {
    version: '1.4.0', date: '2026-09-02', title: 'Time components',
    entries: [
      { kind: 'added', text: 'Time picker, analog clock and world clock.' },
      { kind: 'fixed', text: 'Calendar skipped a day when the month changed.' },
    ],
  },
];

export default function VersionLogDemo() {
  return <VersionLog className="w-full max-w-2xl" releases={releases} openCount={2} />;
}
```

## Without React

- HTML and htmx: `<bef-version-log>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/version-log.json

Source: https://befui.vercel.app/r/version-log.json (`files[0].content`).

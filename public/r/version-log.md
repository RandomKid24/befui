# Version log (`version-log`)

> Version history as one line per release, with how much was added, changed, fixed and removed. Open a line to read it, or filter to one kind and all of them open.

Group: Display. See it work: https://befui.vercel.app/components/version-log

## When to use it

- History and audit. Others for this job: `timeline`, `activity-feed`, `audit-log` (one row per event), `audit-log-pro` (for daily use), `audit-log-detail` (list and detail).

## Add it

```bash
npx github:RandomKid24/befui add version-log
```

```tsx
import { VersionLog } from '@/components/ui/version-log';
```

The file lands in `src/components/ui/version-log.tsx`. It comes with: [changelog](https://befui.vercel.app/r/changelog.md), [icons](https://befui.vercel.app/r/icons.md), [segmented](https://befui.vercel.app/r/segmented.md).

## Props

### VersionLog
Version history as one line per release: version, date, title and how much changed. Open a line to read it. The filter keeps only what was added, changed, fixed or removed, and opens every release that has some. `openCount` releases start open (the newest first). For release notes with pictures that people read top to bottom, use Changelog.

- `releases` (required): `VersionRelease[]`
- `openCount`: `number`, default `1`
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
import { VersionLog, type VersionRelease } from '@/components/ui/version-log';

const releases: VersionRelease[] = [
  {
    version: '2.1.0', date: '2026-10-08', title: 'Boards and reports',
    entries: [
      { kind: 'added', text: 'Kanban board with keyboard moves.' },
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
  return <VersionLog releases={releases} openCount={1} />;
}
```

## Without React

- HTML and htmx: `<bef-version-log>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/version-log.json

Source: https://befui.vercel.app/r/version-log.json (`files[0].content`).

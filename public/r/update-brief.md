# Update brief (`update-brief`)

> A "What is new" popup or panel for your app: each version with its date, headings with icons, and short points that start in bold. The version you are reading stays at the top, and older ones load as you scroll.

Group: Display. See it work: https://befui.vercel.app/components/update-brief

## Add it

```bash
npx github:RandomKid24/befui add update-brief
```

```tsx
import { UpdateBrief, UpdateBriefDialog } from '@/components/ui/update-brief';
```

The file lands in `src/components/ui/update-brief.tsx`. It comes with: [changelog](https://befui.vercel.app/r/changelog.md), [dialog](https://befui.vercel.app/r/dialog.md), [icons](https://befui.vercel.app/r/icons.md).

## Props

### UpdateBrief
What is new, version by version, in a panel that scrolls. The version you are reading stays at the top. For a popup use UpdateBriefDialog.

- `title`: `string`, default `"What's new"`
- `description`: `string`, default `'Newest first'`
- `releases` (required): `UpdateRelease[]`. The newest first
- `onMore`: `() => void`. Called when the reader gets near the end. Add older releases to `releases`; leave it out when there are no more
- `onClose`: `() => void`. Shows a close button
- `className`: `string`

### UpdateBriefDialog
The same thing as a popup over your app.

- `title`: `string`
- `description`: `string`
- `releases` (required): `UpdateRelease[]`. The newest first
- `onMore`: `() => void`. Called when the reader gets near the end. Add older releases to `releases`; leave it out when there are no more
- `className`: `string`
- `open` (required): `boolean`
- `onOpenChange` (required): `(open: boolean) => void`

## Types

```ts
interface UpdateRelease {
  version: string;
  date: string;
  title?: string;
  sections: UpdateSection[];
}

interface UpdateSection {
  icon?: React.ReactNode;
  title: string;
  /** The one thing to know first, in a tinted box. `code` goes between backticks. */
  note?: React.ReactNode;
  /** `title` is the bold start, `text` explains it. */
  items?: { title: string; text?: string }[];
}
```

## Example

```tsx
import * as React from 'react';
import { Button } from '@/components/ui/button';
import { CalendarIcon, FileTextIcon, UsersIcon } from '@/components/ui/icons';
import { UpdateBrief, UpdateBriefDialog, type UpdateRelease } from '@/components/ui/update-brief';

const releases: UpdateRelease[] = [
  {
    version: 'v3.2.0', date: '18 December 2026', title: 'Leave is easier to ask for and to approve',
    sections: [
      {
        icon: <CalendarIcon />, title: 'Leave',
        note: 'Your old requests and your balance are all still here. Nothing to set up.',
        items: [
          { title: 'See your balance first.', text: 'The form shows how many days you have left before you ask.' },
          { title: 'Half days.', text: 'Choose morning or afternoon.' },
          { title: 'Know who else is away.', text: 'A small calendar shows your team while you pick the dates.' },
        ],
      },
      {
        icon: <UsersIcon />, title: 'For managers',
        items: [
          { title: 'Approve from the list.', text: 'You no longer have to open each request.' },
          { title: 'Reminders.', text: 'You get one message a day, not one for every request.' },
        ],
      },
    ],
  },
  {
    version: 'v3.1.0', date: '2 December 2026', title: 'Payslips you can find',
    sections: [
      {
        icon: <FileTextIcon />, title: 'Payslips',
        items: [
          { title: 'All in one place.', text: 'Every payslip since you joined, sorted by month.' },
          { title: 'Download a whole year.', text: 'One file, ready for your tax return.' },
        ],
      },
    ],
  },
];

export default function UpdateBriefDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="grid w-full max-w-2xl justify-items-center gap-4">
      <UpdateBrief releases={releases} />
      <Button variant="outline" onClick={() => setOpen(true)}>Open it as a popup</Button>
      <UpdateBriefDialog open={open} onOpenChange={setOpen} releases={releases} />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-update-brief>`, `<bef-update-brief-dialog>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/update-brief.json

Source: https://befui.vercel.app/r/update-brief.json (`files[0].content`).

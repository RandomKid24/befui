# Changelog (`changelog`)

> Release notes to read top to bottom: the version stays beside each release, with room for a picture, changes grouped by kind, and a line that marks where the reader left off.

Group: Display. See it work: https://befui.vercel.app/components/changelog

## When to use it

- History and audit. Others for this job: `version-log`, `timeline`, `activity-feed`, `audit-log` (one row per event), `audit-log-pro` (for daily use).

## Add it

```bash
npx github:RandomKid24/befui add changelog
```

```tsx
import { ChangelogText, Changelog } from '@/components/ui/changelog';
```

The file lands in `src/components/ui/changelog.tsx`.

## Props

### ChangelogText
Text between backticks as code, and "Label: details" with a bold label, so a long list can be skimmed.

- `children` (required): `React.ReactNode`

### Changelog
Release notes. The version and date stay beside a release while you read it, with room for a picture, and changes are grouped by kind. It follows the width it is given, so it fits a page or a narrow "What's new" panel. Under a fixed header, set `--changelog-top`.

- `releases` (required): `ChangelogRelease[]`
- `seen`: `string`. The last version this person has read. Newer ones get a filled dot, and a line marks where they left off
- `seenLabel`: `string`, default `'You have read everything below'`
- `latest`: `string`, default `releases[0]?.version`. The version called latest. The first one, unless you show a part of the list
- `latestLabel`: `string`, default `'Latest'`
- `labels`: `Partial<Record<ChangelogKind, string>>`. Your own words for the kinds, or another language
- `anchors`: `boolean`. Makes each version a link to itself (`#v1.4.0`), so one release can be shared
- `className`: `string`

## Types

```ts
interface ChangelogRelease {
  version: string;
  date: string;
  title?: string;
  /** One or two sentences under the title: what this release is for. */
  summary?: React.ReactNode;
  /** A picture, a video or a working piece of the thing that is new. */
  media?: React.ReactNode;
  changes: ChangelogChange[];
  /** Under the changes: who made it, a link to read more, a command. */
  footer?: React.ReactNode;
}

interface ChangelogChange {
  type: ChangelogKind;
  /** Plain text can hold `code` between backticks, and "Label: details" gets a bold label. */
  text: React.ReactNode;
}

type ChangelogKind = 'new' | 'improved' | 'fixed' | 'removed';
```

## Example

```tsx
import { Changelog } from '@/components/ui/changelog';
import { Switch } from '@/components/ui/switch';

const reminders = [
  ['3 days before', 'A friendly note with the invoice attached', true],
  ['On the due date', 'The amount and a link to pay', true],
  ['7 days late', 'A firmer note, with a copy to you', false],
] as const;

/** The new thing itself, working, instead of a picture of it. */
const Reminders = () => (
  <ul className="divide-y rounded-lg border bg-card">
    {reminders.map(([when, what, on]) => (
      <li key={when} className="flex items-center gap-4 px-4 py-3">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium">{when}</p>
          <p className="text-[13px] text-muted-foreground">{what}</p>
        </div>
        <Switch defaultChecked={on} aria-label={`Remind ${when.toLowerCase()}`} />
      </li>
    ))}
  </ul>
);

export default function ChangelogDemo() {
  return (
    <Changelog
      className="mx-auto max-w-3xl"
      seen="2.3.1"
      releases={[
        {
          version: '2.4.0', date: '18 Dec 2026', title: 'Reminders that send themselves',
          summary: 'Pick when a customer hears from you. Reminders stop the moment the invoice is paid.',
          media: <Reminders />,
          changes: [
            { type: 'new', text: 'Payment reminders: before, on and after the due date, for all customers or one.' },
            { type: 'improved', text: 'The invoice list shows when the last reminder went out.' },
            { type: 'fixed', text: 'A part payment no longer marks the whole invoice as paid.' },
          ],
        },
        {
          version: '2.3.1', date: '2 Dec 2026', title: 'Exports your accountant can open',
          changes: [
            { type: 'fixed', text: 'Dates in a `.csv` export follow your region.' },
            { type: 'fixed', text: 'Credit notes are included in the monthly total.' },
          ],
        },
        {
          version: '2.3.0', date: '20 Nov 2026', title: 'One customer, many addresses',
          changes: [
            { type: 'new', text: 'Delivery addresses: save as many as you need and choose one on each invoice.' },
            { type: 'removed', text: 'The old address field. What you had there is now the billing address.' },
          ],
        },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-changelog-text>`, `<bef-changelog>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/changelog.json

Source: https://befui.vercel.app/r/changelog.json (`files[0].content`).

# Changelog (`changelog`)

> Release notes: version and date on the left, tagged New, Improved, Fixed or Removed changes on the right.

Group: Display. See it work: https://befui.vercel.app/#/components/changelog

## When to use it

- History and audit. Others for this job: `version-log`, `timeline`, `activity-feed`, `audit-log` (one row per event), `audit-log-pro` (for daily use).

## Add it

```bash
npx github:RandomKid24/befui add changelog
```

```tsx
import { Changelog } from '@/components/ui/changelog';
```

The file lands in `src/components/ui/changelog.tsx`. It comes with: [badge](https://befui.vercel.app/r/badge.md).

## Props

### Changelog
Release notes: one block per version with a dated header and tagged changes.

- `releases` (required): `ChangelogRelease[]`
- `className`: `string`

## Types

```ts
interface ChangelogRelease {
  version: string;
  date: string;
  title?: string;
  changes: ChangelogChange[];
}

interface ChangelogChange {
  type: 'new' | 'improved' | 'fixed' | 'removed';
  text: string;
}
```

## Example

```tsx
import { Changelog } from '@/components/ui/changelog';

export default function ChangelogDemo() {
  return (
    <Changelog
      className="w-full max-w-2xl"
      releases={[
        { version: '1.4.0', date: 'Oct 7, 2026', title: 'Time components', changes: [
          { type: 'new', text: 'Time picker, analog clock, world clock, stopwatch and timer.' },
          { type: 'improved', text: 'Heatmap cells now show a tooltip with the exact count.' },
        ] },
        { version: '1.3.2', date: 'Sep 21, 2026', changes: [
          { type: 'fixed', text: 'Combobox kept the old highlight after the list was filtered.' },
          { type: 'removed', text: 'The deprecated "ghost-outline" button variant.' },
        ] },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-changelog>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/changelog.json

Source: https://befui.vercel.app/r/changelog.json (`files[0].content`).

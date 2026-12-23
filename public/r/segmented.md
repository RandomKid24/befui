# Segmented control (`segmented`)

> Pick one of a few views or ranges. Smaller than tabs.

Group: Inputs. See it work: https://befui.vercel.app/#/components/segmented

## When to use it

- Pick a value (2 to 5 views). Others for this job: `chip`, `checkbox`, `switch`, `toggle`, `toggle-group`.

## Add it

```bash
npx github:RandomKid24/befui add segmented
```

```tsx
import { Segmented } from '@/components/ui/segmented';
```

The file lands in `src/components/ui/segmented.tsx`. It comes with: [motion-hooks](https://befui.vercel.app/r/motion-hooks.md). npm packages: `@radix-ui/react-toggle-group`.

## Props

### Segmented

- `value` (required): `T`
- `onValueChange` (required): `(value: T) => void`
- `options` (required): `SegmentedOption<T>[]`
- `className`: `string`

## Types

```ts
interface SegmentedOption<T extends string> {
  value: T;
  label: React.ReactNode;
}
```

## Example

```tsx
import * as React from 'react';
import { LayoutGridIcon, ListIcon } from '@/components/ui/icons';
import { Segmented } from '@/components/ui/segmented';

export default function SegmentedDemo() {
  const [range, setRange] = React.useState('30d');
  const [view, setView] = React.useState('list');
  return (
    <div className="grid gap-4">
      <Segmented value={range} onValueChange={setRange} options={[{ value: '7d', label: '7 days' }, { value: '30d', label: '30 days' }, { value: '90d', label: '90 days' }]} />
      <Segmented value={view} onValueChange={setView} options={[{ value: 'list', label: <><ListIcon /> List</> }, { value: 'grid', label: <><LayoutGridIcon /> Grid</> }]} />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-segmented>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/segmented.json
- Flutter: `BefSegment`, `BefSegmented`, added with `npx github:RandomKid24/befui add segmented --flutter`

Source: https://befui.vercel.app/r/segmented.json (`files[0].content`).

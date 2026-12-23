# Date preset select (`date-preset-select`)

> A compact Last 7 days dropdown for dashboards: pick a preset and get a from and to range.

Group: Time. See it work: https://befui.vercel.app/#/components/date-preset-select

## When to use it

- Search, filter, keep a view (Last 7 days). Others for this job: `command` (the Ctrl K palette), `filter-bar` (chips you add and remove), `filter-builder` (field, operator and value rows), `histogram-range` (a range filter that shows what it hides), `search-bar` (live results and recent searches).

## Add it

```bash
npx github:RandomKid24/befui add date-preset-select
```

```tsx
import { DatePresetSelect } from '@/components/ui/date-preset-select';
```

The file lands in `src/components/ui/date-preset-select.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [calendar](https://befui.vercel.app/r/calendar.md), [date-picker](https://befui.vercel.app/r/date-picker.md), [dropdown-menu](https://befui.vercel.app/r/dropdown-menu.md), [icons](https://befui.vercel.app/r/icons.md).

## Props

### DatePresetSelect
A compact "Last 7 days" dropdown for dashboards: pick a preset, get a `{ from, to }` range. Smaller than the date range picker when you do not need a calendar. `value` is the label that is selected; `onChange` gets the label and the range worked out for today.

- `value` (required): `string`
- `onChange` (required): `(label: string, range: DateRange) => void`
- `presets`: `RangePreset[]`, default `defaultRangePresets`
- `className`: `string`

## Types

```ts
interface DateRange {
  from?: Date;
  to?: Date;
}

interface RangePreset {
  label: string;
  range: () => DateRange;
}
```

## Example

```tsx
import * as React from 'react';
import { DatePresetSelect } from '@/components/ui/date-preset-select';
import { toast } from '@/components/ui/toast';

export default function DatePresetSelectDemo() {
  const [label, setLabel] = React.useState('Last 7 days');
  return <DatePresetSelect value={label} onChange={(l, r) => { setLabel(l); toast.info(l, `${r.from?.toDateString()} to ${r.to?.toDateString()}`); }} />;
}
```

## Without React

- HTML and htmx: `<bef-date-preset-select>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/date-preset-select.json

Source: https://befui.vercel.app/r/date-preset-select.json (`files[0].content`).

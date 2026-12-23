# Tag input (`tag-input`)

> Type and press Enter to add chips. Backspace removes the last.

Group: Inputs. See it work: https://befui.vercel.app/#/components/tag-input

## When to use it

- Type something. Others for this job: `mention-input`, `inline-edit`, `rich-text-editor`, `coupon-input`, `shortcut-recorder`.

## Add it

```bash
npx github:RandomKid24/befui add tag-input
```

```tsx
import { TagInput } from '@/components/ui/tag-input';
```

The file lands in `src/components/ui/tag-input.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### TagInput
Type and press Enter or comma to add a tag. Backspace on empty input removes the last one.

- `value` (required): `string[]`
- `onValueChange` (required): `(v: string[]) => void`
- `placeholder`: `string`, default `'Add a tag'`
- `className`: `string`
- `invalid`: `boolean`
- `aria-label`: `string`. Name of the text field. Defaults to the placeholder, which disappears once there are tags

## Example

```tsx
import * as React from 'react';
import { TagInput } from '@/components/ui/tag-input';

export default function TagInputDemo() {
  const [v, setV] = React.useState(['Design', 'Remote']);
  return <TagInput className="w-full max-w-sm" value={v} onValueChange={setV} placeholder="Add skills, press Enter" />;
}
```

## Without React

- HTML and htmx: `<bef-tag-input>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/tag-input.json
- Flutter: `BefTagInput`, added with `npx github:RandomKid24/befui add tag-input --flutter`

Source: https://befui.vercel.app/r/tag-input.json (`files[0].content`).

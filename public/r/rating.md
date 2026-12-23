# Rating (`rating`)

> Star rating with hover preview. Read-only when no handler is given.

Group: Inputs. See it work: https://befui.vercel.app/#/components/rating

## When to use it

- Pick a value. Others for this job: `model-picker`, `select`, `combobox` (searchable, one or many), `autocomplete` (suggests as you type), `radio-group`.

## Add it

```bash
npx github:RandomKid24/befui add rating
```

```tsx
import { Rating } from '@/components/ui/rating';
```

The file lands in `src/components/ui/rating.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### Rating
Star rating. Interactive when onValueChange is given, otherwise read-only.

- `value` (required): `number`
- `onValueChange`: `(v: number) => void`
- `max`: `number`, default `5`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { Rating } from '@/components/ui/rating';

export default function RatingDemo() {
  const [v, setV] = React.useState(3);
  return (
    <div className="grid justify-items-center gap-3">
      <Rating value={v} onValueChange={setV} />
      <Rating value={4} className="[&_svg]:size-4" />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-rating>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/rating.json
- Flutter: `BefRating`, added with `npx github:RandomKid24/befui add rating --flutter`

Source: https://befui.vercel.app/r/rating.json (`files[0].content`).

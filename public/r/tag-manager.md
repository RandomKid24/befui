# Tag manager (`tag-manager`)

> Create, rename, recolor and delete labels, with usage counts.

Group: Display. See it work: https://befui.vercel.app/#/components/tag-manager

## When to use it

- Shop and payment. Others for this job: `product-card`, `order-summary`, `order-tracker`, `credit-card`, `pricing-card`.

## Add it

```bash
npx github:RandomKid24/befui add tag-manager
```

```tsx
import { TagManager, tagColors } from '@/components/ui/tag-manager';
```

The file lands in `src/components/ui/tag-manager.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### TagManager
Create, rename, recolor and delete labels. Click a tag name to rename, click its dot to cycle the color, the trash to delete. New tags need a unique name. Controlled: `tags` in, `onChange` out. `usage` shows how many records use each tag.

- `tags` (required): `Tag[]`
- `onChange` (required): `(tags: Tag[]) => void`
- `usage`: `Record<string, number>`, default `{}`
- `className`: `string`

## Types

```ts
interface Tag { id: string; name: string; color: TagColor }

type TagColor = keyof typeof tagColors;
```

## Example

```tsx
import * as React from 'react';
import { TagManager, type Tag } from '@/components/ui/tag-manager';

export default function TagManagerDemo() {
  const [tags, setTags] = React.useState<Tag[]>([
    { id: '1', name: 'Urgent', color: 'rose' },
    { id: '2', name: 'Finance', color: 'green' },
    { id: '3', name: 'Q4 planning', color: 'violet' },
    { id: '4', name: 'Follow up', color: 'amber' },
  ]);
  return <TagManager tags={tags} onChange={setTags} usage={{ '1': 12, '2': 41, '3': 7, '4': 23 }} />;
}
```

## Without React

- HTML and htmx: `<bef-tag-manager>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/tag-manager.json

Source: https://befui.vercel.app/r/tag-manager.json (`files[0].content`).

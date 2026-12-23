# Badge (`badge`)

> Status pill with semantic colors and an optional dot.

Group: Display. See it work: https://befui.vercel.app/#/components/badge

## When to use it

- One number and its status. Others for this job: `status-dot`, `number-ticker`, `format` (money, compact, percent, bytes, duration), `stat-card`, `kpi-strip` (several numbers in one row).

## Add it

```bash
npx github:RandomKid24/befui add badge
```

```tsx
import { Badge } from '@/components/ui/badge';
```

The file lands in `src/components/ui/badge.tsx`.

## Props

### Badge

- `variant`: `'default' | 'outline' | 'primary' | 'success' | 'warning' | 'danger' | 'info'`, default `'default'`
- `dot`: `boolean`

Also takes <span> attributes.

## Example

```tsx
import { CheckIcon } from '@/components/ui/icons';
import { Badge } from '@/components/ui/badge';

export default function BadgeDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge>Default</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="primary">Primary</Badge>
      <Badge variant="success" dot>Approved</Badge>
      <Badge variant="warning" dot>Pending</Badge>
      <Badge variant="danger" dot>Rejected</Badge>
      <Badge variant="info">
        <CheckIcon /> Verified
      </Badge>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-badge>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/badge.json
- Flutter: `BefBadge`, added with `npx github:RandomKid24/befui add badge --flutter`

Source: https://befui.vercel.app/r/badge.json (`files[0].content`).

# Empty state (`empty-state`)

> Dashed placeholder with icon, text and an action.

Group: Display. See it work: https://befui.vercel.app/#/components/empty-state

## When to use it

- Loading, empty, failed. Others for this job: `error-state`, `pull-to-refresh`, `skeleton`, `chart-skeleton`, `loader`.

## Add it

```bash
npx github:RandomKid24/befui add empty-state
```

```tsx
import { EmptyState } from '@/components/ui/empty-state';
```

The file lands in `src/components/ui/empty-state.tsx`.

## Props

### EmptyState

- `icon`: `React.ReactNode`
- `title` (required): `string`
- `description`: `string`
- `action`: `React.ReactNode`
- `className`: `string`

## Example

```tsx
import { InboxIcon } from '@/components/ui/icons';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';

export default function EmptyStateDemo() {
  return (
    <EmptyState
      className="w-full max-w-md"
      icon={<InboxIcon />}
      title="No leave requests"
      description="When someone on your team applies for leave, it shows up here."
      action={<Button size="sm" variant="outline">Invite teammate</Button>}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-empty-state>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/empty-state.json
- Flutter: `BefEmptyState`, added with `npx github:RandomKid24/befui add empty-state --flutter`

Source: https://befui.vercel.app/r/empty-state.json (`files[0].content`).

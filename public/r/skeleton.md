# Skeleton (`skeleton`)

> Shimmering placeholder for content that is loading.

Group: Feedback. See it work: https://befui.vercel.app/#/components/skeleton

## When to use it

- Loading, empty, failed. Others for this job: `chart-skeleton`, `loader`, `spinner`, `empty-state`, `error-state`.

## Add it

```bash
npx github:RandomKid24/befui add skeleton
```

```tsx
import { Skeleton, SkeletonText, SkeletonAvatar, SkeletonCard } from '@/components/ui/skeleton';
```

The file lands in `src/components/ui/skeleton.tsx`.

## Props

### Skeleton

Takes <div> attributes.

### SkeletonText

- `lines`: `number`, default `3`
- `className`: `string`

### SkeletonAvatar

- `className`: `string`

### SkeletonCard

- `className`: `string`

## Example

```tsx
import { Skeleton } from '@/components/ui/skeleton';

export default function SkeletonDemo() {
  return (
    <div className="flex items-center gap-3">
      <Skeleton className="size-10 rounded-full" />
      <div className="grid gap-2">
        <Skeleton className="h-3 w-40" />
        <Skeleton className="h-3 w-24" />
      </div>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-skeleton>`, `<bef-skeleton-text>`, `<bef-skeleton-avatar>`, `<bef-skeleton-card>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/skeleton.json
- Flutter: `BefSkeleton`, added with `npx github:RandomKid24/befui add skeleton --flutter`

Source: https://befui.vercel.app/r/skeleton.json (`files[0].content`).

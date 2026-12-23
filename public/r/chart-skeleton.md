# Chart skeleton (`chart-skeleton`)

> Loading placeholder shaped like a bar, line, pie chart or table so the page does not jump when data arrives.

Group: Feedback. See it work: https://befui.vercel.app/#/components/chart-skeleton

## When to use it

- Loading, empty, failed. Others for this job: `loader`, `spinner`, `empty-state`, `error-state`, `pull-to-refresh`.

## Add it

```bash
npx github:RandomKid24/befui add chart-skeleton
```

```tsx
import { ChartSkeleton } from '@/components/ui/chart-skeleton';
```

The file lands in `src/components/ui/chart-skeleton.tsx`. It comes with: [skeleton](https://befui.vercel.app/r/skeleton.md).

## Props

### ChartSkeleton
Loading placeholder shaped like the chart it stands in for, so the page does not jump when the data arrives.

- `variant`: `'bar' | 'line' | 'pie' | 'table'`, default `'bar'`
- `className`: `string`

## Example

```tsx
import { ChartSkeleton } from '@/components/ui/chart-skeleton';

export default function ChartSkeletonDemo() {
  return (
    <div className="grid w-full gap-8 sm:grid-cols-2">
      <ChartSkeleton variant="bar" />
      <ChartSkeleton variant="line" />
      <ChartSkeleton variant="pie" />
      <ChartSkeleton variant="table" />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-chart-skeleton>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/chart-skeleton.json

Source: https://befui.vercel.app/r/chart-skeleton.json (`files[0].content`).

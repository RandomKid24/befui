# Spinner (`spinner`)

> Tiny CSS spinner that inherits text color.

Group: Feedback. See it work: https://befui.vercel.app/#/components/spinner

## When to use it

- Loading, empty, failed. Others for this job: `empty-state`, `error-state`, `pull-to-refresh`, `skeleton`, `chart-skeleton`.

## Add it

```bash
npx github:RandomKid24/befui add spinner
```

```tsx
import { Spinner } from '@/components/ui/spinner';
```

The file lands in `src/components/ui/spinner.tsx`.

## Props

### Spinner

- `className`: `string`

## Example

```tsx
import { Spinner } from '@/components/ui/spinner';

export default function SpinnerDemo() {
  return (
    <div className="flex items-center gap-5 text-primary">
      <Spinner className="size-3" />
      <Spinner />
      <Spinner className="size-6 border-[3px]" />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-spinner>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/spinner.json
- Flutter: `BefSpinner`, added with `npx github:RandomKid24/befui add spinner --flutter`

Source: https://befui.vercel.app/r/spinner.json (`files[0].content`).

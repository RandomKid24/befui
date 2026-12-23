# Progress (`progress`)

> Thin progress bar with four tones.

Group: Charts. See it work: https://befui.vercel.app/#/components/progress

## When to use it

- One number and its status. Others for this job: `progress-ring`, `ring-chart` (several goals), `radial-bar-chart`, `badge`, `status-dot`.

## Add it

```bash
npx github:RandomKid24/befui add progress
```

```tsx
import { Progress } from '@/components/ui/progress';
```

The file lands in `src/components/ui/progress.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md). npm packages: `@radix-ui/react-progress`.

## Props

### Progress
Bar for a value from 0 to 100. Pass `aria-label` (or label it with `aria-labelledby` on a wrapper) so screen readers know what is progressing.

- `value` (required): `number`
- `tone`: `'primary' | 'success' | 'warning' | 'danger'`, default `'primary'`
- `className`: `string`
- `aria-label`: `string`

## Example

```tsx
import { Progress } from '@/components/ui/progress';

export default function ProgressDemo() {
  return (
    <div className="grid w-80 max-w-full gap-4">
      <Progress value={64} aria-label="Upload progress" />
      <Progress value={88} tone="success" aria-label="Tasks completed" />
      <Progress value={42} tone="warning" aria-label="Storage used" />
      <Progress value={15} tone="danger" aria-label="Battery left" />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-progress>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/progress.json
- Flutter: `BefProgress`, added with `npx github:RandomKid24/befui add progress --flutter`

Source: https://befui.vercel.app/r/progress.json (`files[0].content`).

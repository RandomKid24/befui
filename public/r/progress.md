# Progress (`progress`)

> Thin progress bar with four tones.

Group: Charts. See it work: https://befui.vercel.app/components/progress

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

const bars = [
  { label: 'Uploading photos', value: 64, note: '64%' },
  { label: 'Tasks done', value: 88, note: '22 of 25', tone: 'success' },
  { label: 'Storage', value: 82, note: '82 of 100 GB', tone: 'warning' },
  { label: 'Battery', value: 15, note: '15% left', tone: 'danger' },
] as const;

export default function ProgressDemo() {
  return (
    <div className="grid w-full max-w-md gap-5">
      {bars.map((b) => (
        <div key={b.label} className="grid gap-2">
          <p className="flex justify-between text-sm"><span className="font-medium">{b.label}</span><span className="text-muted-foreground tabular-nums">{b.note}</span></p>
          <Progress value={b.value} tone={'tone' in b ? b.tone : undefined} aria-label={b.label} />
        </div>
      ))}
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-progress>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/progress.json
- Flutter: `BefProgress`, added with `npx github:RandomKid24/befui add progress --flutter`

Source: https://befui.vercel.app/r/progress.json (`files[0].content`).

# Progress ring (`progress-ring`)

> Circular progress with an eased stroke animation.

Group: Charts. See it work: https://befui.vercel.app/#/components/progress-ring

## When to use it

- Shows: One percentage shown as a circle that fills up.
- Read it: A full circle is 100%. The number in the middle is the exact value.
- Use it for: Profile completion, upload progress, a single KPI vs target.
- Skip it when: Several values at once: use radial-bar-chart or a progress bar list.

## Add it

```bash
npx github:RandomKid24/befui add progress-ring
```

```tsx
import { ProgressRing } from '@/components/ui/progress-ring';
```

The file lands in `src/components/ui/progress-ring.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### ProgressRing
Circular progress with the value in the middle. Pass children to replace the label, and `aria-label` to say what is progressing.

- `value` (required): `number`
- `size`: `number`, default `96`
- `stroke`: `number`, default `8`
- `className`: `string`
- `children`: `React.ReactNode`
- `aria-label`: `string`

## Example

```tsx
import * as React from 'react';
import { ProgressRing } from '@/components/ui/progress-ring';

export default function ProgressRingDemo() {
  const [v, setV] = React.useState(0);
  React.useEffect(() => { const t = setTimeout(() => setV(72), 100); return () => clearTimeout(t); }, []);
  return (
    <div className="flex items-center gap-8">
      <ProgressRing value={v} aria-label="Upload progress" />
      <ProgressRing value={v / 2} aria-label="Setup progress" size={72} stroke={6} className="text-success" />
      <button className="text-sm text-primary hover:underline" onClick={() => setV((x) => (x === 72 ? 30 : 72))}>Animate</button>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-progress-ring>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/progress-ring.json
- Flutter: `BefProgressRing`, added with `npx github:RandomKid24/befui add progress-ring --flutter`

Source: https://befui.vercel.app/r/progress-ring.json (`files[0].content`).

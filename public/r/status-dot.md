# Status dot (`status-dot`)

> Small status light with an optional pulse and label.

Group: Display. See it work: https://befui.vercel.app/#/components/status-dot

## When to use it

- One number and its status. Others for this job: `number-ticker`, `format` (money, compact, percent, bytes, duration), `stat-card`, `kpi-strip` (several numbers in one row), `gauge`.

## Add it

```bash
npx github:RandomKid24/befui add status-dot
```

```tsx
import { StatusDot } from '@/components/ui/status-dot';
```

The file lands in `src/components/ui/status-dot.tsx`.

## Props

### StatusDot
Small status light. `pulse` adds a ping ring for live states. Pass children to get a label next to it.

- `tone`: `'success' | 'warning' | 'danger' | 'info' | 'neutral'`, default `'success'`
- `pulse`: `boolean`
- `children`: `React.ReactNode`
- `className`: `string`

## Example

```tsx
import { StatusDot } from '@/components/ui/status-dot';

export default function StatusDotDemo() {
  return (
    <div className="grid gap-3">
      <StatusDot pulse>Live</StatusDot>
      <StatusDot tone="warning">Degraded</StatusDot>
      <StatusDot tone="danger">Offline</StatusDot>
      <StatusDot tone="neutral">Paused</StatusDot>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-status-dot>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/status-dot.json
- Flutter: `BefStatusDot`, added with `npx github:RandomKid24/befui add status-dot --flutter`

Source: https://befui.vercel.app/r/status-dot.json (`files[0].content`).

# Pull to refresh (`pull-to-refresh`)

> Scroll area you pull down from the top to refresh, with a spinner until your promise settles.

Group: Feedback. See it work: https://befui.vercel.app/#/components/pull-to-refresh

## When to use it

- Loading, empty, failed. Others for this job: `skeleton`, `chart-skeleton`, `loader`, `spinner`, `empty-state`.

## Add it

```bash
npx github:RandomKid24/befui add pull-to-refresh
```

```tsx
import { PullToRefresh } from '@/components/ui/pull-to-refresh';
```

The file lands in `src/components/ui/pull-to-refresh.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### PullToRefresh
Scrolling area you pull down from the top to refresh (touch or mouse drag). `onRefresh` returns a promise; the spinner stays until it settles. Give it a height, e.g. `className="h-80"`. Without a drag it behaves like a normal scroll box.

- `onRefresh` (required): `() => Promise<unknown> | void`
- `children` (required): `React.ReactNode`
- `threshold`: `number`, default `64`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { PullToRefresh } from '@/components/ui/pull-to-refresh';

export default function PullToRefreshDemo() {
  const [items, setItems] = React.useState(['Aarav punched in', 'Diya applied for leave', 'Payroll draft created']);
  const refresh = async () => {
    await new Promise((r) => setTimeout(r, 1200));
    setItems((l) => [`New update at ${new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', second: '2-digit' })}`, ...l]);
  };
  return (
    <div className="w-full max-w-xs">
      <PullToRefresh onRefresh={refresh} className="h-64 rounded-xl border bg-card">
        <ul className="divide-y">{items.map((t, i) => <li key={t + i} className="px-4 py-3 text-[13px]">{t}</li>)}</ul>
      </PullToRefresh>
      <p className="mt-2 px-1 text-xs text-muted-foreground">Drag down from the top (touch or mouse).</p>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-pull-to-refresh>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/pull-to-refresh.json
- Flutter: `BefPullToRefresh`, added with `npx github:RandomKid24/befui add pull-to-refresh --flutter`

Source: https://befui.vercel.app/r/pull-to-refresh.json (`files[0].content`).

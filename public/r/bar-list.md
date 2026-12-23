# Bar list (`bar-list`)

> Ranked list with a bar behind each row: top pages, products, sources, countries.

Group: Charts. See it work: https://befui.vercel.app/#/components/bar-list

## When to use it

- Shows: A ranked list with a bar behind each name.
- Read it: The longer the bar behind a row, the bigger its value, scaled to the biggest row. The number is on the right.
- Use it for: Top pages, top products, sources, countries.
- Skip it when: Time series, or when you need more than one number per row.

## Add it

```bash
npx github:RandomKid24/befui add bar-list
```

```tsx
import { BarList } from '@/components/ui/bar-list';
```

The file lands in `src/components/ui/bar-list.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md), [motion-hooks](https://befui.vercel.app/r/motion-hooks.md).

## Props

### BarList
Ranked list with a bar behind each label: top pages, top products, traffic sources. Bars scale to the largest value. `format` styles the number on the right.

- `items` (required): `BarListItem[]`
- `format`: `(n: number) => string`, default `(n) => n.toLocaleString('en-IN')`
- `className`: `string`

## Types

```ts
interface BarListItem {
  label: string;
  value: number;
  href?: string;
}
```

## Example

```tsx
import { BarList } from '@/components/ui/bar-list';

export default function BarListDemo() {
  return (
    <BarList
      className="w-full max-w-sm"
      items={[
        { label: '/pricing', value: 12840 },
        { label: '/docs/getting-started', value: 9210 },
        { label: '/blog/launch-notes', value: 5632 },
        { label: '/signup', value: 3120 },
        { label: '/changelog', value: 1480 },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-bar-list>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/bar-list.json
- Flutter: `BefBarListItem`, `BefBarList`, added with `npx github:RandomKid24/befui add bar-list --flutter`

Source: https://befui.vercel.app/r/bar-list.json (`files[0].content`).

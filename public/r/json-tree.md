# JSON tree (`json-tree`)

> Collapsible JSON viewer with colour-coded values, counts on closed branches, expand and collapse all, and copy path or copy JSON.

Group: Tables. See it work: https://befui.vercel.app/#/components/json-tree

## When to use it

- Parents and children. Others for this job: `hierarchy` (departments, places, accounts: totals add up, drag to move, tick boxes), `tree-select` (pick from a tree in a form), `cascader` (country, state, city), `org-chart` (who reports to whom), `tree-view` (plain nested list).

## Add it

```bash
npx github:RandomKid24/befui add json-tree
```

```tsx
import { JsonTree } from '@/components/ui/json-tree';
```

The file lands in `src/components/ui/json-tree.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### JsonTree
A collapsible JSON viewer for API responses and payloads: keys, colour-coded values, counts on collapsed branches, and a copy button on hover that copies the path (`user.orders[0].id`) or, on a branch, its JSON. `defaultDepth` sets how many levels start open.

- `data` (required): `unknown`
- `defaultDepth`: `number`, default `2`
- `className`: `string`

## Example

```tsx
import { JsonTree } from '@/components/ui/json-tree';

const data = {
  id: 'ord_4471',
  status: 'shipped',
  total: 4999.5,
  paid: true,
  coupon: null,
  customer: { name: 'Aarav Mehta', email: 'aarav@acme.co', address: { city: 'Pune', pin: '411001' } },
  items: [
    { sku: 'TEE-BLK-M', qty: 2, price: 799 },
    { sku: 'CAP-NVY', qty: 1, price: 1200 },
  ],
  tags: ['gift', 'priority'],
};

export default function JsonTreeDemo() {
  return <JsonTree className="w-[32rem] max-w-full" data={data} defaultDepth={2} />;
}
```

## Without React

- HTML and htmx: `<bef-json-tree>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/json-tree.json

Source: https://befui.vercel.app/r/json-tree.json (`files[0].content`).

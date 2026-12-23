# Org chart (`org-chart`)

> Reporting tree with connector lines and collapsible teams.

Group: Planning. See it work: https://befui.vercel.app/#/components/org-chart

## When to use it

- Parents and children (who reports to whom). Others for this job: `tree-view` (plain nested list), `file-tree` (folders and files), `json-tree`, `hierarchy` (departments, places, accounts: totals add up, drag to move, tick boxes), `tree-select` (pick from a tree in a form).

## Add it

```bash
npx github:RandomKid24/befui add org-chart
```

```tsx
import { OrgChart } from '@/components/ui/org-chart';
```

The file lands in `src/components/ui/org-chart.tsx`. It comes with: [avatar](https://befui.vercel.app/r/avatar.md), [icons](https://befui.vercel.app/r/icons.md).

## Props

### OrgChart
Reporting tree. Cards connect with lines; the count chip on each card collapses its team. `openLevels` sets how many levels start open.

- `root` (required): `OrgNode`
- `openLevels`: `number`, default `2`
- `className`: `string`

## Types

```ts
interface OrgNode {
  id: string;
  name: string;
  title?: string;
  avatar?: string;
  children?: OrgNode[];
}
```

## Example

```tsx
import { OrgChart, type OrgNode } from '@/components/ui/org-chart';

const tree: OrgNode = {
  id: 'ceo', name: 'Meera Iyer', title: 'CEO',
  children: [
    { id: 'cto', name: 'Aarav Mehta', title: 'CTO', children: [
      { id: 'e1', name: 'Rohan Das', title: 'Backend lead', children: [{ id: 'e1a', name: 'Ananya K.', title: 'Engineer' }, { id: 'e1b', name: 'Arjun Reddy', title: 'Engineer' }] },
      { id: 'e2', name: 'Diya Rao', title: 'Design lead' },
    ] },
    { id: 'cfo', name: 'Kabir Shah', title: 'CFO', children: [{ id: 'f1', name: 'Nikhil Patil', title: 'Accounts' }] },
    { id: 'chro', name: 'Isha Nair', title: 'Head of People', children: [{ id: 'h1', name: 'Pooja Desai', title: 'Recruiter' }, { id: 'h2', name: 'Tara Menon', title: 'HR partner' }] },
  ],
};

export default function OrgChartDemo() {
  return <OrgChart root={tree} openLevels={2} />;
}
```

## Without React

- HTML and htmx: `<bef-org-chart>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/org-chart.json

Source: https://befui.vercel.app/r/org-chart.json (`files[0].content`).

# Comparison table (`comparison-table`)

> Plans across the top, features down the side, a check, dash or text in each cell. For pricing pages.

Group: Tables. See it work: https://befui.vercel.app/#/components/comparison-table

## When to use it

- Show rows of data (plans by features). Others for this job: `virtual-list` (thousands of rows), `sortable-list` (reorder by dragging), `data-table` (sort, search, pages, row selection, column menu), `table` (plain parts for a static table), `editable-grid` (type into cells like a spreadsheet).

## Add it

```bash
npx github:RandomKid24/befui add comparison-table
```

```tsx
import { ComparisonTable } from '@/components/ui/comparison-table';
```

The file lands in `src/components/ui/comparison-table.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### ComparisonTable
Feature grid for pricing pages: plans across the top, features down the side, a check, dash or text in each cell.

- `plans` (required): `ComparisonPlan[]`
- `groups` (required): `ComparisonGroup[]`
- `className`: `string`

## Types

```ts
interface ComparisonPlan {
  id: string;
  name: string;
  /** Shown under the name, e.g. a price. */
  note?: React.ReactNode;
  highlighted?: boolean;
}

interface ComparisonGroup {
  title?: string;
  rows: ComparisonRow[];
}

interface ComparisonRow {
  feature: string;
  /** Per plan id: true (included), false (not included) or text such as '5 seats'. */
  values: Record<string, boolean | string>;
}
```

## Example

```tsx
import { ComparisonTable } from '@/components/ui/comparison-table';

export default function ComparisonTableDemo() {
  return (
    <ComparisonTable
      className="w-full"
      plans={[
        { id: 'free', name: 'Free', note: '₹0' },
        { id: 'pro', name: 'Pro', note: '₹499 / seat', highlighted: true },
        { id: 'biz', name: 'Business', note: '₹1,299 / seat' },
      ]}
      groups={[
        { title: 'Core', rows: [
          { feature: 'Projects', values: { free: '3', pro: 'Unlimited', biz: 'Unlimited' } },
          { feature: 'Team members', values: { free: '1', pro: '10', biz: 'Unlimited' } },
          { feature: 'Version history', values: { free: false, pro: true, biz: true } },
        ] },
        { title: 'Security', rows: [
          { feature: 'Two-factor sign-in', values: { free: true, pro: true, biz: true } },
          { feature: 'SSO (SAML)', values: { free: false, pro: false, biz: true } },
          { feature: 'Audit log', values: { free: false, pro: false, biz: true } },
        ] },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-comparison-table>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/comparison-table.json

Source: https://befui.vercel.app/r/comparison-table.json (`files[0].content`).

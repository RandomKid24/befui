# Description list (`description-list`)

> Label and value pairs for a details panel, in one to three columns, optionally with dividers.

Group: Display. See it work: https://befui.vercel.app/#/components/description-list

## When to use it

- Group content (label and value pairs). Others for this job: `separator`, `carousel`, `image-gallery`, `media-player`, `code-block`.

## Add it

```bash
npx github:RandomKid24/befui add description-list
```

```tsx
import { DescriptionList } from '@/components/ui/description-list';
```

The file lands in `src/components/ui/description-list.tsx`.

## Props

### DescriptionList
Label and value pairs for a details panel (customer, order, employee). `columns` is 1 to 3 on wide screens; `bordered` puts a divider between rows.

- `items` (required): `DescriptionItem[]`
- `columns`: `1 | 2 | 3`, default `2`
- `bordered`: `boolean`
- `className`: `string`

## Types

```ts
interface DescriptionItem {
  label: string;
  value: React.ReactNode;
  /** Span the full row, for long text. */
  wide?: boolean;
}
```

## Example

```tsx
import { Badge } from '@/components/ui/badge';
import { DescriptionList } from '@/components/ui/description-list';

export default function DescriptionListDemo() {
  return (
    <DescriptionList
      className="w-full max-w-xl"
      columns={2}
      bordered
      items={[
        { label: 'Customer', value: 'Northwind Traders' },
        { label: 'Status', value: <Badge variant="success" dot>Active</Badge> },
        { label: 'Plan', value: 'Business, yearly' },
        { label: 'Renews on', value: '14 Jan 2027' },
        { label: 'Billing email', value: 'accounts@northwind.in' },
        { label: 'GSTIN', value: '29ABCDE1234F1Z5' },
        { label: 'Notes', value: 'Wants invoices sent to two people, reminder 7 days before renewal.', wide: true },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-description-list>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/description-list.json
- Flutter: `BefDescriptionItem`, `BefDescriptionList`, added with `npx github:RandomKid24/befui add description-list --flutter`

Source: https://befui.vercel.app/r/description-list.json (`files[0].content`).

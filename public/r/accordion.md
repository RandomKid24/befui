# Accordion (`accordion`)

> Collapsible sections with a smooth height animation. Single or multiple open.

Group: Display. See it work: https://befui.vercel.app/#/components/accordion

## When to use it

- Group content. Others for this job: `collapsible`, `description-list` (label and value pairs), `separator`, `carousel`, `image-gallery`.

## Add it

```bash
npx github:RandomKid24/befui add accordion
```

```tsx
import { Accordion } from '@/components/ui/accordion';
```

The file lands in `src/components/ui/accordion.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### Accordion
Items-driven accordion. Height animates smoothly via grid rows, so no measuring.

- `items` (required): `AccordionItem[]`
- `multiple`: `boolean`, default `false`
- `defaultOpen`: `string[]`, default `[]`
- `className`: `string`

## Types

```ts
interface AccordionItem {
  id: string;
  title: React.ReactNode;
  content: React.ReactNode;
}
```

## Example

```tsx
import { Accordion } from '@/components/ui/accordion';

export default function AccordionDemo() {
  return (
    <Accordion
      className="w-full max-w-lg"
      defaultOpen={['a']}
      items={[
        { id: 'a', title: 'How are leave balances calculated?', content: 'Accrual runs on the first of every month, pro-rated for new joiners.' },
        { id: 'b', title: 'Can managers delegate approvals?', content: 'Yes. Set a delegate for any date range from the approvals page.' },
        { id: 'c', title: 'Where is payroll data stored?', content: 'Encrypted at rest, in the region you pick at signup.' },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-accordion>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/accordion.json
- Flutter: `BefAccordionItem`, `BefAccordion`, added with `npx github:RandomKid24/befui add accordion --flutter`

Source: https://befui.vercel.app/r/accordion.json (`files[0].content`).

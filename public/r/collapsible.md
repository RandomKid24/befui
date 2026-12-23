# Collapsible (`collapsible`)

> One section that opens with a smooth height animation.

Group: Display. See it work: https://befui.vercel.app/#/components/collapsible

## When to use it

- Group content. Others for this job: `description-list` (label and value pairs), `separator`, `carousel`, `image-gallery`, `media-player`.

## Add it

```bash
npx github:RandomKid24/befui add collapsible
```

```tsx
import { Collapsible } from '@/components/ui/collapsible';
```

The file lands in `src/components/ui/collapsible.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### Collapsible
One section that opens and closes with a smooth height animation. For several together use Accordion.

- `title` (required): `React.ReactNode`
- `defaultOpen`: `boolean`, default `false`
- `className`: `string`
- `children` (required): `React.ReactNode`

## Example

```tsx
import { Collapsible } from '@/components/ui/collapsible';

export default function CollapsibleDemo() {
  return (
    <div className="w-full max-w-sm rounded-xl border bg-card px-4 py-2">
      <Collapsible title="Show advanced options" defaultOpen>
        Delegate approvals, set a carry-over cap and choose who is notified when a request is rejected.
      </Collapsible>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-collapsible>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/collapsible.json
- Flutter: `BefCollapsible`, added with `npx github:RandomKid24/befui add collapsible --flutter`

Source: https://befui.vercel.app/r/collapsible.json (`files[0].content`).

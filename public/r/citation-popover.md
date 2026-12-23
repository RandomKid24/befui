# Citation popover (`citation-popover`)

> A numbered citation inside an answer that opens a card with the site, title and quote on hover or focus. The number is a real link.

Group: AI. See it work: https://befui.vercel.app/#/components/citation-popover

## When to use it

- AI features. Others for this job: `attachment`, `artifact-panel`, `message-feedback`, `token-meter`, `eval-table`.

## Add it

```bash
npx github:RandomKid24/befui add citation-popover
```

```tsx
import { CitationPopover } from '@/components/ui/citation-popover';
```

The file lands in `src/components/ui/citation-popover.tsx`. It comes with: [hover-card](https://befui.vercel.app/r/hover-card.md), [icons](https://befui.vercel.app/r/icons.md).

## Props

### CitationPopover
A number to drop inside an answer ("grew 12% [1]") that opens a small card on hover or focus: site, title and the passage that was used. The number is a real link to the source, so touch and screen readers get the same thing without the card.

- `n` (required): `number`
- `source` (required): `Citation`
- `className`: `string`

## Types

```ts
interface Citation {
  title: string;
  site: string;
  href: string;
  /** The passage the answer leans on. */
  quote?: string;
}
```

## Example

```tsx
import { CitationPopover } from '@/components/ui/citation-popover';

export default function CitationPopoverDemo() {
  return (
    <p className="max-w-lg text-sm leading-7">
      Unused casual leave lapses on 31 March
      <CitationPopover n={1} source={{ title: 'Leave policy 2025: carry-forward and encashment', site: 'handbook.acme.co', href: '#policy', quote: 'Casual leave does not carry forward. Any balance at the end of the financial year lapses.' }} />
      , while up to 30 days of earned leave can be carried over
      <CitationPopover n={2} source={{ title: 'Leave FAQ: what lapses on 31 March', site: 'help.acme.co', href: '#faq', quote: 'Earned leave carries forward up to a maximum of 30 days.' }} />
      .
    </p>
  );
}
```

## Without React

- HTML and htmx: `<bef-citation-popover>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/citation-popover.json

Source: https://befui.vercel.app/r/citation-popover.json (`files[0].content`).

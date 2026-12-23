# Sources (`sources`)

> Numbered citation chips (Cite) to drop inside an answer, and a SourceList of cards with title and site under it.

Group: AI. See it work: https://befui.vercel.app/#/components/sources

## When to use it

- AI features. Others for this job: `citation-popover`, `attachment`, `artifact-panel`, `message-feedback`, `token-meter`.

## Add it

```bash
npx github:RandomKid24/befui add sources
```

```tsx
import { Cite, SourceList } from '@/components/ui/sources';
```

The file lands in `src/components/ui/sources.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### Cite
Small numbered chip to drop inside an answer: "...grew 12% [1]". Links to the source.

- `n` (required): `number`
- `href`: `string`
- `title`: `string`

### SourceList
The sources under an answer, one numbered card each. Wraps on small screens.

- `sources` (required): `Source[]`
- `className`: `string`

## Types

```ts
interface Source { id: string; title: string; site: string; href: string }
```

## Example

```tsx
import { SourceList, type Source } from '@/components/ui/sources';

const sources: Source[] = [
  { id: '1', title: 'Leave policy 2025: carry-forward and encashment', site: 'handbook.acme.co', href: '#policy' },
  { id: '2', title: 'Leave FAQ: what lapses on 31 March', site: 'help.acme.co', href: '#faq' },
  { id: '3', title: 'HR circular 14: changes to casual leave', site: 'intranet.acme.co', href: '#circular' },
];

export default function SourcesDemo() {
  return <SourceList sources={sources} className="w-full max-w-2xl" />;
}
```

## Without React

- HTML and htmx: `<bef-cite>`, `<bef-source-list>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/sources.json
- Flutter: `BefSource`, `BefCite`, `BefSourceList`, added with `npx github:RandomKid24/befui add sources --flutter`

Source: https://befui.vercel.app/r/sources.json (`files[0].content`).

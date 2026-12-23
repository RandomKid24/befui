# Table of contents (`table-of-contents`)

> On this page list that highlights the section currently in view.

Group: Navigation. See it work: https://befui.vercel.app/#/components/table-of-contents

## When to use it

- Frame and navigation. Others for this job: `scroll-progress`, `user-menu`, `org-switcher`, `split-pane`, `resizable-panels`.

## Add it

```bash
npx github:RandomKid24/befui add table-of-contents
```

```tsx
import { TableOfContents } from '@/components/ui/table-of-contents';
```

The file lands in `src/components/ui/table-of-contents.tsx`.

## Props

### TableOfContents
"On this page" list that highlights the section in view. Items point at element ids; clicking scrolls smoothly.

- `items` (required): `TocItem[]`
- `className`: `string`

## Types

```ts
interface TocItem {
  id: string;
  label: string;
  level?: 1 | 2;
}
```

## Example

```tsx
import { TableOfContents } from '@/components/ui/table-of-contents';

// The ids must exist on the page. In your app they are your own headings.
export default function TableOfContentsDemo() {
  return (
    <div className="grid w-full max-w-md gap-6 sm:grid-cols-[1fr_10rem]">
      <div className="text-[13px] text-muted-foreground">
        {['Overview', 'Install', 'Usage', 'Props'].map((h) => <section key={h} id={`toc-${h}`} className="py-3"><h4 className="font-semibold text-foreground">{h}</h4><p>Scroll the page and the list highlights the section in view.</p></section>)}
      </div>
      <TableOfContents items={[{ id: 'toc-Overview', label: 'Overview' }, { id: 'toc-Install', label: 'Install' }, { id: 'toc-Usage', label: 'Usage' }, { id: 'toc-Props', label: 'Props', level: 2 }]} />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-table-of-contents>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/table-of-contents.json

Source: https://befui.vercel.app/r/table-of-contents.json (`files[0].content`).

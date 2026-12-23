# Docs sidebar (`sidebar-docs`)

> Navigation for docs and help sites: section titles, links, nested pages on a guide line, a bar on the current page and small New or Beta tags.

Group: Navigation. See it work: https://befui.vercel.app/#/components/sidebar-docs

## When to use it

- Frame and navigation. Others for this job: `floating-shell` (menu floating over a backdrop), `settings-layout`, `navbar`, `navigation-menu`, `menubar`.

## Add it

```bash
npx github:RandomKid24/befui add sidebar-docs
```

```tsx
import { SidebarDocs } from '@/components/ui/sidebar-docs';
```

The file lands in `src/components/ui/sidebar-docs.tsx`. It comes with: [badge](https://befui.vercel.app/r/badge.md), [motion-hooks](https://befui.vercel.app/r/motion-hooks.md).

## Props

### SidebarDocs
Navigation for docs and help sites: section titles, plain links, and nested pages hanging off a thin guide line. The page you are on gets a bar and its parents stay open. Items with `tag` show a small badge.

- `sections` (required): `DocsSection[]`
- `value` (required): `string`
- `onChange` (required): `(id: string) => void`
- `className`: `string`

## Types

```ts
interface DocsSection { title: string; items: DocsLink[] }

interface DocsLink { id: string; label: string; /** Small tag such as New or Beta. */ tag?: string; children?: DocsLink[] }
```

## Example

```tsx
import * as React from 'react';
import { SidebarDocs } from '@/components/ui/sidebar-docs';

function Page({ title }: { title: string }) {
  return (
    <div className="flex-1 p-6">
      <h3 className="text-lg font-semibold capitalize">{title}</h3>
      <div className="mt-4 grid gap-2"><div className="h-3 w-3/4 rounded bg-muted" /><div className="h-3 w-1/2 rounded bg-muted" /><div className="h-24 rounded-lg bg-muted/60" /></div>
    </div>
  );
}

const sections = [
  { title: 'Getting started', items: [{ id: 'intro', label: 'Introduction' }, { id: 'install', label: 'Installation' }, { id: 'quick', label: 'Quick start', tag: 'New' }] },
  { title: 'Guides', items: [
    { id: 'auth', label: 'Authentication', children: [{ id: 'auth-keys', label: 'API keys' }, { id: 'auth-oauth', label: 'OAuth' }] },
    { id: 'webhooks', label: 'Webhooks', tag: 'Beta' },
    { id: 'errors', label: 'Errors' },
  ] },
  { title: 'Reference', items: [{ id: 'api', label: 'REST API' }, { id: 'sdk', label: 'SDKs' }] },
];

export default function SidebarDocsDemo() {
  const [v, setV] = React.useState('auth-keys');
  return (
    <div className="flex h-[26rem] w-full max-w-3xl overflow-hidden rounded-xl border bg-background">
      <SidebarDocs sections={sections} value={v} onChange={setV} />
      <Page title={v.replace('-', ' ')} />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-sidebar-docs>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/sidebar-docs.json

Source: https://befui.vercel.app/r/sidebar-docs.json (`files[0].content`).

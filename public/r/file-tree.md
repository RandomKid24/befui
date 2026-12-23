# File tree (`file-tree`)

> Folder and file tree like an editor sidebar: folders first, file-type icons, open and close, arrow-key navigation, full path on select.

Group: Navigation. See it work: https://befui.vercel.app/#/components/file-tree

## When to use it

- Parents and children (folders and files). Others for this job: `json-tree`, `hierarchy` (departments, places, accounts: totals add up, drag to move, tick boxes), `tree-select` (pick from a tree in a form), `cascader` (country, state, city), `org-chart` (who reports to whom).

## Add it

```bash
npx github:RandomKid24/befui add file-tree
```

```tsx
import { FileTree } from '@/components/ui/file-tree';
```

The file lands in `src/components/ui/file-tree.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### FileTree
A folder and file tree like an editor sidebar: folders first, file-type icons, click to open or close, and `onSelect` gives the full path (`src/app/page.tsx`). Arrow keys walk the tree; Right opens a folder, Left closes it or goes to the parent.

- `nodes` (required): `FileNode[]`
- `selected`: `string`
- `onSelect`: `(path: string) => void`
- `defaultOpen`: `string[]`, default `[]`. Folder paths that start open
- `className`: `string`

## Types

```ts
interface FileNode {
  name: string;
  /** Present on folders. A folder with an empty array is an empty folder. */
  children?: FileNode[];
}
```

## Example

```tsx
import * as React from 'react';
import { FileTree, type FileNode } from '@/components/ui/file-tree';

const files: FileNode[] = [
  { name: 'src', children: [
    { name: 'app', children: [{ name: 'page.tsx' }, { name: 'layout.tsx' }, { name: 'globals.css' }] },
    { name: 'components', children: [{ name: 'button.tsx' }, { name: 'card.tsx' }, { name: 'ui', children: [] }] },
    { name: 'lib', children: [{ name: 'utils.ts' }] },
  ] },
  { name: 'public', children: [{ name: 'logo.svg' }, { name: 'hero.png' }] },
  { name: 'package.json' },
  { name: 'README.md' },
  { name: 'tsconfig.json' },
];

export default function FileTreeDemo() {
  const [file, setFile] = React.useState('src/app/page.tsx');
  return (
    <div className="grid w-72 max-w-full gap-3">
      <FileTree className="rounded-xl border bg-card p-2" nodes={files} selected={file} onSelect={setFile} defaultOpen={['src', 'src/app']} />
      <p className="text-xs text-muted-foreground">Opened: <code>{file}</code></p>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-file-tree>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/file-tree.json

Source: https://befui.vercel.app/r/file-tree.json (`files[0].content`).

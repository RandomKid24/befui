# File manager (`file-manager`)

> Folder browser with breadcrumb, list and grid views, selection and double-click or Enter to open.

Group: Tables. See it work: https://befui.vercel.app/#/components/file-manager

## When to use it

- Bring data in, manage files. Others for this job: `kv-editor` (environment variables, headers), `csv-import` (match columns, fix bad rows, then import), `file-uploader` (progress for each file), `dropzone` (simple drop area), `image-upload`.

## Add it

```bash
npx github:RandomKid24/befui add file-manager
```

```tsx
import { FileManager } from '@/components/ui/file-manager';
```

The file lands in `src/components/ui/file-manager.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### FileManager
Folder browser with breadcrumb, list and grid views, and single selection. You hold the current `path` and the `items` in it: `onOpen` fires on double-click or Enter (open a folder, preview a file), `onNavigate(i)` when a breadcrumb is clicked.

- `path` (required): `string[]`
- `items` (required): `FileItem[]`
- `onNavigate` (required): `(depth: number) => void`
- `onOpen` (required): `(item: FileItem) => void`
- `className`: `string`

## Types

```ts
interface FileItem {
  id: string;
  name: string;
  type: 'folder' | 'file' | 'image';
  /** Bytes. Shown for files. */
  size?: number;
  modified: string;
}
```

## Example

```tsx
import * as React from 'react';
import { FileManager, type FileItem } from '@/components/ui/file-manager';

const tree: Record<string, FileItem[]> = {
  '': [
    { id: 'hr', name: 'HR', type: 'folder', modified: '07 Oct' },
    { id: 'fin', name: 'Finance', type: 'folder', modified: '05 Oct' },
    { id: 'brand', name: 'Brand assets', type: 'folder', modified: '28 Sep' },
    { id: 'readme', name: 'Welcome.pdf', type: 'file', size: 482000, modified: '01 Sep' },
  ],
  hr: [
    { id: 'policy', name: 'Leave policy 2026.pdf', type: 'file', size: 910000, modified: '06 Oct' },
    { id: 'offer', name: 'Offer letter template.docx', type: 'file', size: 64000, modified: '02 Oct' },
    { id: 'org', name: 'Org chart.png', type: 'image', size: 1840000, modified: '30 Sep' },
  ],
  fin: [
    { id: 'p', name: 'Payroll September.xlsx', type: 'file', size: 233000, modified: '05 Oct' },
    { id: 'inv', name: 'Invoices', type: 'folder', modified: '03 Oct' },
  ],
  brand: [
    { id: 'logo', name: 'Logo.png', type: 'image', size: 54000, modified: '12 Sep' },
    { id: 'guide', name: 'Brand guide.pdf', type: 'file', size: 5200000, modified: '12 Sep' },
  ],
  inv: [{ id: 'i1', name: 'INV-204.pdf', type: 'file', size: 88000, modified: '03 Oct' }],
};

export default function FileManagerDemo() {
  const [trail, setTrail] = React.useState<{ id: string; name: string }[]>([]);
  const here = trail.length ? trail[trail.length - 1].id : '';
  return (
    <FileManager
      className="max-w-xl"
      path={['Files', ...trail.map((t) => t.name)]}
      items={tree[here] ?? []}
      onNavigate={(d) => setTrail(trail.slice(0, d))}
      onOpen={(it) => it.type === 'folder' && setTrail([...trail, { id: it.id, name: it.name }])}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-file-manager>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/file-manager.json

Source: https://befui.vercel.app/r/file-manager.json (`files[0].content`).

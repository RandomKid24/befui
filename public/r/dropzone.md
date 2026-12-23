# Dropzone (`dropzone`)

> Drag and drop file area with size check and removable file list.

Group: Inputs. See it work: https://befui.vercel.app/#/components/dropzone

## When to use it

- Bring data in, manage files (simple drop area). Others for this job: `image-upload`, `avatar-upload`, `file-manager`, `kv-editor` (environment variables, headers), `csv-import` (match columns, fix bad rows, then import).

## Add it

```bash
npx github:RandomKid24/befui add dropzone
```

```tsx
import { Dropzone } from '@/components/ui/dropzone';
```

The file lands in `src/components/ui/dropzone.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### Dropzone
Drag and drop file area that also opens the file picker on click or Enter. You own the File[] state.

- `files` (required): `File[]`
- `onFilesChange` (required): `(files: File[]) => void`
- `accept`: `string`
- `multiple`: `boolean`, default `true`
- `maxSizeMB`: `number`, default `10`
- `hint`: `string`, default `'Drop files here or click to browse'`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { Dropzone } from '@/components/ui/dropzone';

export default function DropzoneDemo() {
  const [files, setFiles] = React.useState<File[]>([]);
  return <Dropzone className="w-full max-w-md" files={files} onFilesChange={setFiles} />;
}
```

## Without React

- HTML and htmx: `<bef-dropzone>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/dropzone.json

Source: https://befui.vercel.app/r/dropzone.json (`files[0].content`).

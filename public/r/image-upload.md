# Image upload (`image-upload`)

> Thumbnail grid with remove buttons, a cover label and a drop tile. Limits count, type and size.

Group: Inputs. See it work: https://befui.vercel.app/#/components/image-upload

## When to use it

- Bring data in, manage files. Others for this job: `avatar-upload`, `file-manager`, `kv-editor` (environment variables, headers), `csv-import` (match columns, fix bad rows, then import), `file-uploader` (progress for each file).

## Add it

```bash
npx github:RandomKid24/befui add image-upload
```

```tsx
import { ImageUpload } from '@/components/ui/image-upload';
```

The file lands in `src/components/ui/image-upload.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### ImageUpload
Grid of image thumbnails with a drop tile to add more. You own the File[] state. Previews are revoked when files go away. `max` caps the count; images over `maxSizeMB` are skipped with a message.

- `files` (required): `File[]`
- `onFilesChange` (required): `(files: File[]) => void`
- `max`: `number`, default `6`
- `maxSizeMB`: `number`, default `5`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { ImageUpload } from '@/components/ui/image-upload';

export default function ImageUploadDemo() {
  const [files, setFiles] = React.useState<File[]>([]);
  return <ImageUpload className="w-full max-w-md" files={files} onFilesChange={setFiles} max={6} />;
}
```

## Without React

- HTML and htmx: `<bef-image-upload>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/image-upload.json

Source: https://befui.vercel.app/r/image-upload.json (`files[0].content`).

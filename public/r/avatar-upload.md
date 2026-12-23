# Avatar upload (`avatar-upload`)

> Click-to-change profile picture with instant preview, size and type checks, and a Remove link.

Group: Inputs. See it work: https://befui.vercel.app/#/components/avatar-upload

## When to use it

- Bring data in, manage files. Others for this job: `file-manager`, `kv-editor` (environment variables, headers), `csv-import` (match columns, fix bad rows, then import), `file-uploader` (progress for each file), `dropzone` (simple drop area).

## Add it

```bash
npx github:RandomKid24/befui add avatar-upload
```

```tsx
import { AvatarUpload } from '@/components/ui/avatar-upload';
```

The file lands in `src/components/ui/avatar-upload.tsx`. It comes with: [avatar](https://befui.vercel.app/r/avatar.md), [icons](https://befui.vercel.app/r/icons.md).

## Props

### AvatarUpload
Avatar you click to choose a new picture, with a Remove link. Shows a preview straight away; `onChange` gets the File (or null when removed). Upload it yourself. `src` is the current saved picture, if any.

- `name` (required): `string`
- `src`: `string`
- `onChange` (required): `(file: File | null) => void`
- `maxSizeMB`: `number`, default `3`
- `size`: `'lg' | 'xl'`, default `'xl'`
- `className`: `string`

## Example

```tsx
import { AvatarUpload } from '@/components/ui/avatar-upload';

export default function AvatarUploadDemo() {
  return <AvatarUpload name="Aarav Mehta" onChange={(f) => console.log(f)} />;
}
```

## Without React

- HTML and htmx: `<bef-avatar-upload>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/avatar-upload.json

Source: https://befui.vercel.app/r/avatar-upload.json (`files[0].content`).

# Key value editor (`kv-editor`)

> Environment variables or headers as key and value rows: values hidden until shown, duplicate keys flagged, and paste a .env file to fill many rows.

Group: Inputs. See it work: https://befui.vercel.app/#/components/kv-editor

## When to use it

- Bring data in, manage files (environment variables, headers). Others for this job: `csv-import` (match columns, fix bad rows, then import), `file-uploader` (progress for each file), `dropzone` (simple drop area), `image-upload`, `avatar-upload`.
- Developer settings. Others for this job: `api-key-manager`, `feature-flag-table`, `webhook-log`.

## Add it

```bash
npx github:RandomKid24/befui add kv-editor
```

```tsx
import { KvEditor, parseEnv } from '@/components/ui/kv-editor';
```

The file lands in `src/components/ui/kv-editor.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md).

## Props

### KvEditor
Edit environment variables or headers as key and value rows: add and remove rows, values hidden until you show them, duplicate keys flagged, and paste a whole `.env` file into a key field to fill many rows at once. Controlled with `pairs` and `onChange`.

- `pairs` (required): `KvPair[]`
- `onChange` (required): `(pairs: KvPair[]) => void`
- `secret`: `boolean`, default `true`
- `keyPlaceholder`: `string`, default `'KEY'`
- `valuePlaceholder`: `string`, default `'value'`
- `className`: `string`

## Types

```ts
interface KvPair { key: string; value: string }
```

## Functions

- `parseEnv(text: string): KvPair[]`: Turns pasted `.env` text (`KEY=value`, `# comments`, quotes) into pairs.

## Example

```tsx
import * as React from 'react';
import { KvEditor, type KvPair } from '@/components/ui/kv-editor';

export default function KvEditorDemo() {
  const [pairs, setPairs] = React.useState<KvPair[]>([
    { key: 'DATABASE_URL', value: 'postgres://app:s3cret@db.acme.co/prod' },
    { key: 'STRIPE_KEY', value: 'sk_live_51Hxyz' },
    { key: 'LOG_LEVEL', value: 'info' },
  ]);
  return <KvEditor className="w-[38rem] max-w-full" pairs={pairs} onChange={setPairs} />;
}
```

## Without React

- HTML and htmx: `<bef-kv-editor>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/kv-editor.json

Source: https://befui.vercel.app/r/kv-editor.json (`files[0].content`).

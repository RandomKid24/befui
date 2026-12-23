# Attachment (`attachment`)

> A file attached to a prompt: icon or thumbnail, name, size, an upload progress line, an error state and a remove button.

Group: AI. See it work: https://befui.vercel.app/#/components/attachment

## When to use it

- AI features. Others for this job: `artifact-panel`, `message-feedback`, `token-meter`, `eval-table`, `voice-wave`.

## Add it

```bash
npx github:RandomKid24/befui add attachment
```

```tsx
import { Attachment } from '@/components/ui/attachment';
```

The file lands in `src/components/ui/attachment.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### Attachment
A file attached to a prompt: icon, name, size and a thin progress line while it uploads. `status="error"` turns it red. Pass `onRemove` to show the x. Images show `preview` as a thumbnail when you give a URL.

- `name` (required): `string`
- `size`: `string`. Already formatted, e.g. "2.4 MB"
- `status`: `'uploading' | 'done' | 'error'`, default `'done'`
- `progress`: `number`. 0 to 100, while uploading
- `preview`: `string`
- `onRemove`: `() => void`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { Attachment } from '@/components/ui/attachment';

export default function AttachmentDemo() {
  const [files, setFiles] = React.useState(['offer-letter-v3.pdf', 'org-chart.png']);
  const [pct, setPct] = React.useState(35);
  React.useEffect(() => {
    const id = setInterval(() => setPct((p) => (p >= 100 ? 8 : p + 9)), 700);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="flex flex-wrap gap-2">
      {files.map((f) => <Attachment key={f} name={f} size={f.endsWith('pdf') ? '248 KB' : '1.2 MB'} onRemove={() => setFiles((l) => l.filter((x) => x !== f))} />)}
      <Attachment name="payroll-october.xlsx" status="uploading" progress={pct} />
      <Attachment name="scan-0042.png" status="error" onRemove={() => {}} />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-attachment>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/attachment.json
- Flutter: `BefAttachment`, added with `npx github:RandomKid24/befui add attachment --flutter`

Source: https://befui.vercel.app/r/attachment.json (`files[0].content`).

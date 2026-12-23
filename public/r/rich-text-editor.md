# Rich text editor (`rich-text-editor`)

> Small editor with bold, italic, underline, heading, lists, quote and link. Value is HTML. Built on contentEditable, no dependency.

Group: Inputs. See it work: https://befui.vercel.app/#/components/rich-text-editor

## When to use it

- Type something. Others for this job: `coupon-input`, `shortcut-recorder`, `signature-field`, `signature-pad`, `label` (Field: label, hint and error).

## Add it

```bash
npx github:RandomKid24/befui add rich-text-editor
```

```tsx
import { RichTextEditor } from '@/components/ui/rich-text-editor';
```

The file lands in `src/components/ui/rich-text-editor.tsx`.

## Props

### RichTextEditor
Small rich text editor: bold, italic, underline, heading, lists, quote and link. `value` is an HTML string. Pasted content is reduced to plain text. Sanitize the HTML again on the server before showing it to other people.

- `value` (required): `string`
- `onChange` (required): `(html: string) => void`
- `placeholder`: `string`, default `'Write something'`
- `minHeight`: `number`, default `140`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { RichTextEditor } from '@/components/ui/rich-text-editor';

export default function RichTextEditorDemo() {
  const [html, setHtml] = React.useState('<p>Quarterly review notes: <b>on track</b> for the October release.</p><ul><li>Ship the reports block</li><li>Review hiring plan</li></ul>');
  return (
    <div className="grid w-full max-w-xl gap-3">
      <RichTextEditor value={html} onChange={setHtml} />
      <pre className="overflow-x-auto rounded-lg bg-muted p-3 font-mono text-[11px] text-muted-foreground">{html}</pre>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-rich-text-editor>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/rich-text-editor.json

Source: https://befui.vercel.app/r/rich-text-editor.json (`files[0].content`).

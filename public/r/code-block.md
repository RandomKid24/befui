# Code block (`code-block`)

> Code with a title, optional line numbers and a copy button. No highlighter dependency.

Group: Display. See it work: https://befui.vercel.app/#/components/code-block

## When to use it

- Group content. Others for this job: `terminal`, `markdown`, `kbd`, `brand-icons`, `qr-code` (drawn in the page, no service).

## Add it

```bash
npx github:RandomKid24/befui add code-block
```

```tsx
import { CodeBlock } from '@/components/ui/code-block';
```

The file lands in `src/components/ui/code-block.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### CodeBlock
Code with an optional title, line numbers and a copy button. Plain text, no syntax highlighter, so it stays tiny.

- `code` (required): `string`
- `title`: `string`
- `lineNumbers`: `boolean`
- `maxHeight`: `number`
- `className`: `string`

## Example

```tsx
import { CodeBlock } from '@/components/ui/code-block';

export default function CodeBlockDemo() {
  return <CodeBlock className="w-full max-w-lg" title="terminal" lineNumbers code={`npx github:RandomKid24/befui init\nnpx github:RandomKid24/befui add button card`} />;
}
```

## Without React

- HTML and htmx: `<bef-code-block>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/code-block.json
- Flutter: `BefCodeBlock`, added with `npx github:RandomKid24/befui add code-block --flutter`

Source: https://befui.vercel.app/r/code-block.json (`files[0].content`).

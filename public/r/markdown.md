# Markdown (`markdown`)

> Renders Markdown text as styled elements with no HTML injection: headings, bold, italic, code, code blocks, lists, quotes and safe links. For AI answers and notes.

Group: Display. See it work: https://befui.vercel.app/#/components/markdown

## When to use it

- Group content. Others for this job: `kbd`, `brand-icons`, `qr-code` (drawn in the page, no service), `card`, `accordion`.

## Add it

```bash
npx github:RandomKid24/befui add markdown
```

```tsx
import { Markdown } from '@/components/ui/markdown';
```

The file lands in `src/components/ui/markdown.tsx`.

## Props

### Markdown
Turns Markdown text into styled elements without `dangerouslySetInnerHTML`: headings, paragraphs, bold, italic, inline code, fenced code blocks, bullet and numbered lists, quotes, rules and links (only http, https, mailto and relative ones). For AI answers and notes. It covers the everyday subset; for tables or HTML in Markdown, use a full library.

- `children` (required): `string`
- `className`: `string`

## Example

```tsx
import { Markdown } from '@/components/ui/markdown';

const text = `# Release notes

Version **2.4** ships today. It adds *offline mode* and fixes the \`sync\` bug reported in [issue 482](https://example.com/issues/482).

## What changed
- Faster startup, about **40%** quicker
- New \`--watch\` flag for the CLI
- Dark mode follows the system

1. Update the package
2. Run the migration
3. Restart the app

> Heads up: the old config format is read-only from now on.

\`\`\`bash
npm install acme@2.4
acme migrate --dry-run
\`\`\`
`;

export default function MarkdownDemo() {
  return <Markdown className="w-[36rem] max-w-full">{text}</Markdown>;
}
```

## Without React

- HTML and htmx: `<bef-markdown>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/markdown.json

Source: https://befui.vercel.app/r/markdown.json (`files[0].content`).

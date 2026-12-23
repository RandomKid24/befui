# Artifact panel (`artifact-panel`)

> The side panel next to a chat for what the AI made: Preview and Code tabs, copy, download, expand and close.

Group: AI. See it work: https://befui.vercel.app/#/components/artifact-panel

## When to use it

- AI features. Others for this job: `message-feedback`, `token-meter`, `eval-table`, `voice-wave`, `ai-chat`.

## Add it

```bash
npx github:RandomKid24/befui add artifact-panel
```

```tsx
import { ArtifactPanel } from '@/components/ui/artifact-panel';
```

The file lands in `src/components/ui/artifact-panel.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### ArtifactPanel
The side panel next to a chat where something the AI made lives: a document, a page, a snippet. Header with title, a Preview / Code switch, copy, download, expand and close. You pass the rendered result as `children` and the raw text as `code`.

- `title` (required): `string`
- `children` (required): `React.ReactNode`. The rendered result, shown on the Preview tab
- `code`: `string`. The raw text, shown on the Code tab and used by Copy and Download. Leave out for a preview-only panel
- `language`: `string`, default `'text'`
- `filename`: `string`
- `onClose`: `() => void`
- `className`: `string`

## Example

```tsx
import { ArtifactPanel } from '@/components/ui/artifact-panel';

const code = `export function Greeting({ name }: { name: string }) {
  return <h1 className="text-2xl font-semibold">Hello, {name}</h1>;
}
`;

export default function ArtifactPanelDemo() {
  return (
    <ArtifactPanel className="h-80" title="Greeting component" language="tsx" filename="greeting.tsx" code={code}>
      <h1 className="text-2xl font-semibold">Hello, Aarav</h1>
    </ArtifactPanel>
  );
}
```

## Without React

- HTML and htmx: `<bef-artifact-panel>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/artifact-panel.json

Source: https://befui.vercel.app/r/artifact-panel.json (`files[0].content`).

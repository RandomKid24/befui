# Artifact panel (`artifact-panel`)

> The side panel next to a chat for what the AI made: Preview and Code tabs, copy, download, expand and close.

Group: AI. See it work: https://befui.vercel.app/components/artifact-panel

## When to use it

- AI features. Others for this job: `message-feedback`, `token-meter`, `eval-table`, `voice-wave`, `voice-thread`.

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

const slip = [['Basic pay', '₹62,000'], ['House rent', '₹24,800'], ['Travel', '₹3,200'], ['Tax', '−₹8,450']];
const code = `export function Payslip({ name, month, rows, total }) {
  return (
    <section>
      <p>{month}</p>
      <h1>{name}</h1>
      <dl>
        {rows.map(([label, amount]) => (
          <div key={label}><dt>{label}</dt><dd>{amount}</dd></div>
        ))}
      </dl>
      <strong>{total}</strong>
    </section>
  );
}
`;

export default function ArtifactPanelDemo() {
  return (
    <ArtifactPanel className="h-[26rem] w-full max-w-xl" title="Payslip" language="tsx" filename="payslip.tsx" code={code}>
      <section className="mx-auto max-w-sm text-sm">
        <p className="text-muted-foreground">December 2026</p>
        <h1 className="text-2xl font-semibold tracking-tight">Aarav Mehta</h1>
        <dl className="mt-4 divide-y border-y">{slip.map(([label, amount]) => <div key={label} className="flex justify-between py-2.5"><dt className="text-muted-foreground">{label}</dt><dd className="tabular-nums">{amount}</dd></div>)}</dl>
        <p className="mt-3 flex items-baseline justify-between font-medium">You get <span className="text-2xl font-semibold tabular-nums">₹81,550</span></p>
      </section>
    </ArtifactPanel>
  );
}
```

## Without React

- HTML and htmx: `<bef-artifact-panel>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/artifact-panel.json

Source: https://befui.vercel.app/r/artifact-panel.json (`files[0].content`).

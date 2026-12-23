# Diff viewer (`diff-viewer`)

> Before and after text as a unified diff: red removed lines, green added lines, line numbers, and unchanged stretches folded.

Group: Display. See it work: https://befui.vercel.app/#/components/diff-viewer

## When to use it

- History and audit (before and after text). Others for this job: `compare` (before and after pictures), `changelog`, `version-log`, `timeline`, `activity-feed`.

## Add it

```bash
npx github:RandomKid24/befui add diff-viewer
```

```tsx
import { DiffViewer } from '@/components/ui/diff-viewer';
```

The file lands in `src/components/ui/diff-viewer.tsx`.

## Props

### DiffViewer
Before and after text as a unified diff (changelogs, config, contracts, document edits): removed lines in red with a minus, added lines in green with a plus, line numbers for both sides and a count of changes on top. Long unchanged stretches fold into "N unchanged lines" (click to open) once they pass `context` lines on each side.

- `before` (required): `string`
- `after` (required): `string`
- `title`: `string`
- `context`: `number`, default `2`
- `className`: `string`

## Example

```tsx
import { DiffViewer } from '@/components/ui/diff-viewer';

const before = `# Plan limits
seats: 10
storage_gb: 50
support: email
sso: false
audit_log: false

# Billing
currency: INR
tax_rate: 0.18
invoice_prefix: INV
net_days: 14
late_fee_percent: 1.5
`;
const after = `# Plan limits
seats: 25
storage_gb: 100
support: email
sso: true
audit_log: false

# Billing
currency: INR
tax_rate: 0.18
invoice_prefix: INV
net_days: 14
late_fee_percent: 1.5
grace_days: 3
`;

export default function DiffViewerDemo() {
  return <DiffViewer className="w-[36rem] max-w-full" title="plans.yml" before={before} after={after} context={1} />;
}
```

## Without React

- HTML and htmx: `<bef-diff-viewer>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/diff-viewer.json

Source: https://befui.vercel.app/r/diff-viewer.json (`files[0].content`).

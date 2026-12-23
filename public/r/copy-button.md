# Copy button (`copy-button`)

> Copies text and morphs to a check.

Group: Inputs. See it work: https://befui.vercel.app/#/components/copy-button

## When to use it

- Buttons. Others for this job: `theme-toggle`, `button`, `split-button` (one action and its relatives), `fab` (round, on mobile).

## Add it

```bash
npx github:RandomKid24/befui add copy-button
```

```tsx
import { CopyButton } from '@/components/ui/copy-button';
```

The file lands in `src/components/ui/copy-button.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### CopyButton
Icon button that copies `value` and morphs to a check for two seconds.

- `value` (required): `string`

Also takes <button> attributes.

## Example

```tsx
import { CopyButton } from '@/components/ui/copy-button';

export default function CopyButtonDemo() {
  const cmd = 'npm i clsx tailwind-merge';
  return (
    <div className="flex items-center gap-2 rounded-lg border bg-muted py-1.5 pl-3 pr-1.5">
      <code className="font-mono text-sm">{cmd}</code>
      <CopyButton value={cmd} />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-copy-button>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/copy-button.json
- Flutter: `BefCopyButton`, added with `npx github:RandomKid24/befui add copy-button --flutter`

Source: https://befui.vercel.app/r/copy-button.json (`files[0].content`).

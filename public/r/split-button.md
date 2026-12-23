# Split button (`split-button`)

> A button with a menu of related actions attached: the main part runs the usual action, the arrow opens the others.

Group: Inputs. See it work: https://befui.vercel.app/#/components/split-button

## When to use it

- Buttons (one action and its relatives). Others for this job: `fab` (round, on mobile), `copy-button`, `theme-toggle`, `button`.

## Add it

```bash
npx github:RandomKid24/befui add split-button
```

```tsx
import { SplitButton } from '@/components/ui/split-button';
```

The file lands in `src/components/ui/split-button.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [dropdown-menu](https://befui.vercel.app/r/dropdown-menu.md), [icons](https://befui.vercel.app/r/icons.md).

## Props

### SplitButton
A button with a menu of related actions attached: the main part runs the usual action, the arrow opens the others (Save, Save as draft).

- `children` (required): `React.ReactNode`
- `onClick`: `() => void`
- `actions` (required): `SplitAction[]`
- `variant`: `'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'link' | 'soft' | 'dark' | 'glow' | 'shine' | 'brutal' | 'raised' | 'outlineGlow'`, default `'primary'`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'icon' | 'icon-sm'`, default `'md'`
- `className`: `string`

## Types

```ts
interface SplitAction {
  label: string;
  onSelect: () => void;
}
```

## Example

```tsx
import { SplitButton } from '@/components/ui/split-button';
import { toast } from '@/components/ui/toast';

export default function SplitButtonDemo() {
  return (
    <SplitButton
      onClick={() => toast.success('Published')}
      actions={[
        { label: 'Save as draft', onSelect: () => toast.info('Saved as draft') },
        { label: 'Schedule for later', onSelect: () => toast.info('Scheduled') },
        { label: 'Publish and share', onSelect: () => toast.success('Published and shared') },
      ]}
    >
      Publish
    </SplitButton>
  );
}
```

## Without React

- HTML and htmx: `<bef-split-button>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/split-button.json

Source: https://befui.vercel.app/r/split-button.json (`files[0].content`).

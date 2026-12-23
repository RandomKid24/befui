# Button (`button`)

> Thirteen variants from plain to glow, shine and 3D press, pill shape, five sizes, loading state, and asChild for links.

Group: Inputs. See it work: https://befui.vercel.app/#/components/button

## When to use it

- Buttons. Others for this job: `split-button` (one action and its relatives), `fab` (round, on mobile), `copy-button`, `theme-toggle`.

## Add it

```bash
npx github:RandomKid24/befui add button
```

```tsx
import { Button } from '@/components/ui/button';
```

The file lands in `src/components/ui/button.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md). npm packages: `@radix-ui/react-slot`.

## Props

### Button

- `variant`: `'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'link' | 'soft' | 'dark' | 'glow' | 'shine' | 'brutal' | 'raised' | 'outlineGlow'`, default `'primary'`
- `shape`: `'default' | 'pill'`, default `'default'`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'icon' | 'icon-sm'`, default `'md'`
- `asChild`: `boolean`
- `loading`: `boolean`

Also takes <button> attributes.

## Example

```tsx
import { DownloadIcon } from '@/components/ui/icons';
import { Button } from '@/components/ui/button';

export default function ButtonDemo() {
  return (
    <Button>
      <DownloadIcon /> Export
    </Button>
  );
}
```

## Without React

- HTML and htmx: `<bef-button>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/button.json
- Flutter: `BefButton`, added with `npx github:RandomKid24/befui add button --flutter`

Source: https://befui.vercel.app/r/button.json (`files[0].content`).

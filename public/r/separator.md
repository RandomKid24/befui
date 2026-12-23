# Separator (`separator`)

> Horizontal or vertical divider.

Group: Display. See it work: https://befui.vercel.app/#/components/separator

## When to use it

- Group content. Others for this job: `carousel`, `image-gallery`, `media-player`, `code-block`, `terminal`.

## Add it

```bash
npx github:RandomKid24/befui add separator
```

```tsx
import { Separator } from '@/components/ui/separator';
```

The file lands in `src/components/ui/separator.tsx`. npm packages: `@radix-ui/react-separator`.

## Props

### Separator

- `orientation`: `'horizontal' | 'vertical'`, default `'horizontal'`. Either `vertical` or `horizontal`
- `decorative`: `boolean`. Whether or not the component is purely decorative

Also takes <div> attributes.

## Example

```tsx
import { Separator } from '@/components/ui/separator';

export default function SeparatorDemo() {
  return (
    <div className="w-64 text-[13px]">
      <p className="font-medium">befui</p>
      <p className="text-muted-foreground">Slim React components.</p>
      <Separator className="my-3" />
      <div className="flex h-5 items-center gap-3">
        <span>Docs</span>
        <Separator orientation="vertical" />
        <span>Blocks</span>
        <Separator orientation="vertical" />
        <span>Source</span>
      </div>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-separator>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/separator.json
- Flutter: `BefSeparator`, added with `npx github:RandomKid24/befui add separator --flutter`

Source: https://befui.vercel.app/r/separator.json (`files[0].content`).

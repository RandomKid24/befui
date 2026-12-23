# Kbd (`kbd`)

> Keyboard key hint.

Group: Display. See it work: https://befui.vercel.app/#/components/kbd

## When to use it

- Group content. Others for this job: `brand-icons`, `qr-code` (drawn in the page, no service), `card`, `accordion`, `collapsible`.

## Add it

```bash
npx github:RandomKid24/befui add kbd
```

```tsx
import { Kbd } from '@/components/ui/kbd';
```

The file lands in `src/components/ui/kbd.tsx`.

## Props

### Kbd

Takes HTML attributes.

## Example

```tsx
import { Kbd } from '@/components/ui/kbd';

export default function KbdDemo() {
  return (
    <p className="flex items-center gap-1.5 text-[13px] text-muted-foreground">
      Press <Kbd>Ctrl</Kbd> <Kbd>K</Kbd> to search
    </p>
  );
}
```

## Without React

- HTML and htmx: `<bef-kbd>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/kbd.json

Source: https://befui.vercel.app/r/kbd.json (`files[0].content`).

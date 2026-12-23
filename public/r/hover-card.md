# Hover card (`hover-card`)

> Rich preview that opens when you hover or focus a link, for profiles and references.

Group: Overlays. See it work: https://befui.vercel.app/#/components/hover-card

## When to use it

- Ask, explain, show on top. Others for this job: `tooltip` (also InfoTip and TruncatedText), `dropdown-menu`, `context-menu` (right click), `image-viewer`, `shortcuts-dialog` (opens on ?).

## Add it

```bash
npx github:RandomKid24/befui add hover-card
```

```tsx
import { HoverCard, HoverCardTrigger, HoverCardContent } from '@/components/ui/hover-card';
```

The file lands in `src/components/ui/hover-card.tsx`. npm packages: `@radix-ui/react-hover-card`.

## Props

### HoverCard
Preview card that opens on hover or keyboard focus. Opens after 200 ms and closes after 100 ms unless you pass other delays. The card itself cannot be reached with the keyboard or announced reliably by screen readers, so keep links, buttons and anything essential out of it: the trigger must already carry the same information or action.

- `children`: `React.ReactNode | undefined`
- `open`: `boolean | undefined`
- `defaultOpen`: `boolean | undefined`
- `onOpenChange`: `{ bivarianceHack(open: boolean): void }['bivarianceHack'] | undefined`
- `openDelay`: `number | undefined`, default `200`
- `closeDelay`: `number | undefined`, default `100`

### HoverCardTrigger

Takes <a> attributes.

### HoverCardContent

- `side`: `'top' | 'right' | 'bottom' | 'left'`
- `sideOffset`: `number`, default `8`
- `align`: `'start' | 'center' | 'end'`, default `'center'`
- `alignOffset`: `number`

Also takes <div> attributes, the placing and dismiss props of its Radix part.

## Example

```tsx
import { Avatar } from '@/components/ui/avatar';
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/ui/hover-card';

export default function HoverCardDemo() {
  return (
    <p className="text-sm text-muted-foreground">
      Design review notes from{' '}
      <HoverCard>
        <HoverCardTrigger asChild>
          <a href="#ada" className="font-medium text-foreground underline underline-offset-4">@ada</a>
        </HoverCardTrigger>
        <HoverCardContent>
          <div className="flex gap-3">
            <Avatar name="Ada Lovelace" size="md" />
            <div className="space-y-1">
              <p className="text-sm font-semibold">Ada Lovelace</p>
              <p className="text-[13px] text-muted-foreground">Leads the design system. Reviews every new component before it ships.</p>
            </div>
          </div>
        </HoverCardContent>
      </HoverCard>
      {' '}and the team.
    </p>
  );
}
```

## Without React

- HTML and htmx: `<bef-hover-card>`, `<bef-hover-card-trigger>`, `<bef-hover-card-content>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/hover-card.json

Source: https://befui.vercel.app/r/hover-card.json (`files[0].content`).

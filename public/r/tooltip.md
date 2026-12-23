# Tooltip (`tooltip`)

> Hint on hover and focus. Optional title, keyboard shortcut, light style and arrow, plus an (i) InfoTip and a TruncatedText that only shows a tooltip when cut off.

Group: Overlays. See it work: https://befui.vercel.app/#/components/tooltip

## When to use it

- Ask, explain, show on top (also InfoTip and TruncatedText). Others for this job: `dropdown-menu`, `context-menu` (right click), `image-viewer`, `shortcuts-dialog` (opens on ?), `dialog` (also Sheet, a side panel).

## Add it

```bash
npx github:RandomKid24/befui add tooltip
```

```tsx
import { TooltipProvider, Tooltip, InfoTip, TruncatedText } from '@/components/ui/tooltip';
```

The file lands in `src/components/ui/tooltip.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md), [kbd](https://befui.vercel.app/r/kbd.md). npm packages: `@radix-ui/react-tooltip`.

## Props

### TooltipProvider

- `children` (required): `React.ReactNode`
- `delayDuration`: `number`, default `150`. The duration from when the pointer enters the trigger until the tooltip gets opened
- `skipDelayDuration`: `number`. How much time a user has to enter another trigger without incurring a delay again
- `disableHoverableContent`: `boolean`. When `true`, trying to hover the content will result in the tooltip closing as the pointer leaves the trigger

### Tooltip
Wrap any element: `<Tooltip content="Save"><Button/></Tooltip>`. Needs one TooltipProvider above. Add `title` for a bold first line, `shortcut` for a key hint, `variant="light"` for a card look, `arrow` for a pointer.

- `content`: `React.ReactNode`
- `title`: `React.ReactNode`
- `shortcut`: `string[]`. Keys shown as keycaps, e.g. ['⌘', 'S']
- `side`: `'top' | 'right' | 'bottom' | 'left'`, default `'top'`
- `align`: `'start' | 'center' | 'end'`, default `'center'`
- `variant`: `'dark' | 'light'`, default `'dark'`
- `arrow`: `boolean`, default `false`
- `className`: `string`
- `children` (required): `React.ReactElement`

### InfoTip
Small (i) icon that explains a label or field on hover and keyboard focus.

- `content` (required): `React.ReactNode`
- `title`: `React.ReactNode`
- `side`: `'top' | 'right' | 'bottom' | 'left'`, default `'top'`
- `className`: `string`

### TruncatedText
Truncates to one line and shows the full text in a tooltip, but only when it is actually cut off. Handy in table cells.

- `children` (required): `string`
- `className`: `string`
- `side`: `'top' | 'right' | 'bottom' | 'left'`, default `'top'`

## Example

```tsx
import { BellIcon, EditIcon, SaveIcon, Share2Icon } from '@/components/ui/icons';
import { Button } from '@/components/ui/button';
import { InfoTip, Tooltip, TooltipProvider, TruncatedText } from '@/components/ui/tooltip';

export default function TooltipDemo() {
  return (
    <TooltipProvider>
      <div className="grid justify-items-center gap-5">
        <div className="flex gap-2">
          <Tooltip content="Edit"><Button variant="outline" size="icon" aria-label="Edit"><EditIcon /></Button></Tooltip>
          <Tooltip content="Share" side="bottom" arrow><Button variant="outline" size="icon" aria-label="Share"><Share2Icon /></Button></Tooltip>
          <Tooltip content="Notifications" side="right"><Button variant="outline" size="icon" aria-label="Notifications"><BellIcon /></Button></Tooltip>
          <Tooltip content="Save changes" shortcut={['⌘', 'S']}><Button variant="outline" size="icon" aria-label="Save changes"><SaveIcon /></Button></Tooltip>
        </div>
        <div className="flex items-center gap-1.5 text-sm font-medium">
          Net 30 terms
          <InfoTip title="Payment terms" content="Invoice is due 30 days after it is issued. Late fees start on day 31." />
        </div>
        <div className="w-44 rounded-md border px-3 py-2 text-sm">
          <TruncatedText>Quarterly vendor reconciliation report, final draft</TruncatedText>
        </div>
      </div>
    </TooltipProvider>
  );
}
```

## Without React

- HTML and htmx: `<bef-tooltip-provider>`, `<bef-tooltip>`, `<bef-info-tip>`, `<bef-truncated-text>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/tooltip.json
- Flutter: `BefTooltip`, added with `npx github:RandomKid24/befui add tooltip --flutter`

Source: https://befui.vercel.app/r/tooltip.json (`files[0].content`).

# Resizable panels (`resizable-panels`)

> Three panels side by side: drag the left and right panels wider or narrower, or collapse them. For inbox and IDE layouts.

Group: Layout. See it work: https://befui.vercel.app/#/components/resizable-panels

## When to use it

- Frame and navigation. Others for this job: `app-shell`, `sidebar`, `sidebar-workspace`, `sidebar-split`, `sidebar-rail`.

## Add it

```bash
npx github:RandomKid24/befui add resizable-panels
```

```tsx
import { ResizablePanels } from '@/components/ui/resizable-panels';
```

The file lands in `src/components/ui/resizable-panels.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### ResizablePanels
Three panels side by side for IDE and inbox layouts: a left and right panel you can drag wider or narrower (or focus the edge and use the arrow keys) and collapse with the small button, and a centre panel that takes the rest. Sizes are in pixels. On a phone the side panels start collapsed so the centre gets the room.

- `left` (required): `React.ReactNode`
- `center` (required): `React.ReactNode`
- `right`: `React.ReactNode`
- `leftWidth`: `number`, default `220`
- `rightWidth`: `number`, default `260`
- `className`: `string`

## Example

```tsx
import { ResizablePanels } from '@/components/ui/resizable-panels';

export default function ResizablePanelsDemo() {
  return (
    <ResizablePanels
      className="w-[42rem] max-w-full"
      left={<ul className="grid gap-1 text-sm">{['Inbox', 'Starred', 'Sent', 'Drafts', 'Archive'].map((x) => <li key={x} className="rounded-md px-2 py-1.5 hover:bg-secondary">{x}</li>)}</ul>}
      center={<div className="text-sm"><p className="font-medium">Quarterly planning</p><p className="mt-1 text-muted-foreground">Drag the thin lines to resize the side panels, or use the arrow buttons to collapse them.</p></div>}
      right={<div className="text-sm text-muted-foreground"><p className="font-medium text-foreground">Details</p><p className="mt-1">From: Aarav Mehta</p><p>Labels: Planning</p></div>}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-resizable-panels>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/resizable-panels.json

Source: https://befui.vercel.app/r/resizable-panels.json (`files[0].content`).

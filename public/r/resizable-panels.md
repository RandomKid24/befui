# Resizable panels (`resizable-panels`)

> Three panels side by side: drag the left and right panels wider or narrower, or collapse them. For inbox and IDE layouts.

Group: Layout. See it work: https://befui.vercel.app/components/resizable-panels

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
import * as React from 'react';
import { Avatar } from '@/components/ui/avatar';
import { ResizablePanels } from '@/components/ui/resizable-panels';

const mails = [
  { from: 'Aarav Mehta', about: 'Quarterly planning', at: '09:40', text: ['Hi Meera,', 'The plan for January is ready. Two teams still need a number for hiring, and I would like to settle that before the holidays.', 'Could we take half an hour on Monday?'], label: 'Planning', file: 'plan-q1.pdf, 420 KB' },
  { from: 'Harbour House', about: 'Signed contract', at: '09:12', text: ['Hello,', 'The signed contract is attached. The first delivery can go out on 4 January, to the back entrance.', 'Thank you for the quick answer.'], label: 'Customers', file: 'contract.pdf, 1.2 MB' },
  { from: 'Isha Nair', about: 'Payroll is ready', at: 'Mon', text: ['Hi Meera,', 'December is ready to check: 142 people, ₹86.4 lakh. Nothing unusual, three people changed their bank.'], label: 'Payroll', file: 'december.xlsx, 88 KB' },
];

/** Drag the lines between the panels, or press the arrows at the top to fold a side away. */
export default function ResizablePanelsDemo() {
  const [at, setAt] = React.useState(0), mail = mails[at]!;
  return (
    <ResizablePanels
      className="w-full"
      left={<ul className="grid gap-0.5 text-[13px]">{mails.map((m, i) => <li key={m.from}><button type="button" aria-current={i === at || undefined} onClick={() => setAt(i)} className="w-full rounded-md px-2.5 py-2 text-start outline-none hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring aria-[current]:bg-accent"><span className="flex justify-between gap-2"><b className="truncate font-medium">{m.from}</b><span className="text-xs text-muted-foreground">{m.at}</span></span><span className="block truncate text-muted-foreground">{m.about}</span></button></li>)}</ul>}
      center={<article className="px-2 text-sm leading-relaxed"><h3 className="text-base font-semibold">{mail.about}</h3>{mail.text.map((p) => <p key={p} className="mt-3">{p}</p>)}</article>}
      right={<dl className="grid gap-4 text-[13px]"><div><dt className="text-muted-foreground">From</dt><dd className="mt-1 flex items-center gap-2 font-medium"><Avatar name={mail.from} size="sm" />{mail.from}</dd></div><div><dt className="text-muted-foreground">Label</dt><dd className="font-medium">{mail.label}</dd></div><div><dt className="text-muted-foreground">Attached</dt><dd className="font-medium">{mail.file}</dd></div></dl>}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-resizable-panels>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/resizable-panels.json

Source: https://befui.vercel.app/r/resizable-panels.json (`files[0].content`).

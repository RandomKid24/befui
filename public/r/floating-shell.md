# Floating shell (`floating-shell`)

> Dashboard frame with a see-through menu floating over a soft backdrop: a sidebar that folds to icons or a top bar, a stretching highlight and a phone drawer.

Group: Layout. See it work: https://befui.vercel.app/components/floating-shell

## When to use it

- Frame and navigation (menu floating over a backdrop). Others for this job: `settings-layout`, `navbar`, `navigation-menu`, `menubar`, `bottom-nav`.

## Add it

```bash
npx github:RandomKid24/befui add floating-shell
```

```tsx
import { GlassPanel, FloatingShell, glass } from '@/components/ui/floating-shell';
```

The file lands in `src/components/ui/floating-shell.tsx`. It comes with: [avatar](https://befui.vercel.app/r/avatar.md), [button](https://befui.vercel.app/r/button.md), [command](https://befui.vercel.app/r/command.md), [dialog](https://befui.vercel.app/r/dialog.md), [icons](https://befui.vercel.app/r/icons.md), [stretch-nav](https://befui.vercel.app/r/stretch-nav.md), [theme-toggle](https://befui.vercel.app/r/theme-toggle.md).

## Props

### GlassPanel
A card on the glass backdrop with an optional heading row.

- `title`: `string`
- `note`: `string`
- `action`: `React.ReactNode`

Also takes HTML attributes without title.

### FloatingShell
Dashboard frame where the menu floats over a soft coloured backdrop. The sidebar folds to icons, and becomes a drawer on phones.

- `brand` (required): `{ name: string; tagline?: string; mark: React.ReactNode }`
- `groups` (required): `FloatingNavGroup[]`
- `value` (required): `string`
- `onChange` (required): `(id: string) => void`
- `layout`: `'sidebar' | 'top'`, default `'sidebar'`. 'sidebar' floats a collapsible menu on the side; 'top' floats a menu bar across the top
- `actions`: `React.ReactNode`. Right side of the top row, before the theme toggle
- `footer`: `React.ReactNode`. Card at the bottom of the sidebar, hidden when it is collapsed
- `user`: `{ name: string; role?: string }`. The signed-in person: shown at the bottom of the sidebar, or at the end of the top bar
- `children` (required): `React.ReactNode`
- `className`: `string`

## Types

```ts
interface FloatingNavGroup { label: string; items: FloatingNavItem[] }

interface FloatingNavItem { id: string; label: string; icon: React.ReactNode; badge?: number }
```

## Example

```tsx
import * as React from 'react';
import { Avatar } from '@/components/ui/avatar';
import { FloatingShell, GlassPanel } from '@/components/ui/floating-shell';
import { GridIcon, HomeIcon, UsersIcon, WalletIcon } from '@/components/ui/icons';
import { KpiStrip } from '@/components/ui/kpi-strip';

const kpis = [{ label: 'Orders today', value: 48, delta: 9 }, { label: 'To collect', value: '₹3.2L', delta: -4, inverse: true }, { label: 'People here', value: '21 of 26' }];
const views: Record<string, [string, string, [string, string, string][]]> = {
  overview: ['Newest orders', 'Since this morning', [['Harbour House', '12 office chairs', '₹45,360'], ['Orbit Labs', '2 teak tables', '₹57,000'], ['Lumen Studio', '24 cushions', '₹8,160'], ['Juniper Hotel', '40 desk lamps', '₹96,000']]],
  people: ['People', 'Who is away today', [['Kabir Shah', 'Holiday until 30 December', '3 days'], ['Leela Iyer', 'Ill', 'Today'], ['Tom Dsouza', 'Course in Mumbai', '2 days']]],
  money: ['Money', 'Bills that are due', [['Orbit Labs', 'Due since 18 December', '₹1,10,000'], ['Mint Cafe', 'Due today', '₹21,600'], ['Quayside Hotel', 'Due on 2 January', '₹86,000']]],
};

export default function FloatingShellDemo() {
  const [view, setView] = React.useState('overview'), [title, note, rows] = views[view]!;
  return (
    <FloatingShell
      className="overflow-hidden rounded-xl border"
      brand={{ name: 'Northwind', tagline: 'Workspace', mark: <HomeIcon /> }}
      value={view}
      onChange={setView}
      groups={[{ label: 'Menu', items: [{ id: 'overview', label: 'Overview', icon: <GridIcon /> }, { id: 'people', label: 'People', icon: <UsersIcon />, badge: 3 }, { id: 'money', label: 'Money', icon: <WalletIcon /> }] }]}
    >
      <KpiStrip className="mb-4" items={kpis} />
      <GlassPanel title={title} note={note}>
        <ul className="divide-y divide-foreground/10 text-[13px]">
          {rows.map(([name, text, end]) => <li key={name} className="flex items-center gap-3 py-3"><Avatar name={name} /><span className="min-w-0 flex-1"><b className="block truncate font-medium">{name}</b><span className="block truncate text-muted-foreground">{text}</span></span><span className="font-medium tabular-nums">{end}</span></li>)}
        </ul>
      </GlassPanel>
    </FloatingShell>
  );
}
```

## Without React

- HTML and htmx: `<bef-glass-panel>`, `<bef-floating-shell>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/floating-shell.json

Source: https://befui.vercel.app/r/floating-shell.json (`files[0].content`).

# Floating shell (`floating-shell`)

> Dashboard frame with a see-through menu floating over a soft backdrop: a sidebar that folds to icons or a top bar, a stretching highlight and a phone drawer.

Group: Layout. See it work: https://befui.vercel.app/#/components/floating-shell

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
import { FloatingShell, GlassPanel } from '@/components/ui/floating-shell';
import { GridIcon, HomeIcon, UsersIcon, WalletIcon } from '@/components/ui/icons';

export default function FloatingShellDemo() {
  const [view, setView] = React.useState('overview');
  return (
    <FloatingShell
      className="max-w-4xl overflow-hidden rounded-xl border"
      brand={{ name: 'Northwind', tagline: 'Workspace', mark: <HomeIcon /> }}
      value={view}
      onChange={setView}
      groups={[{ label: 'Menu', items: [{ id: 'overview', label: 'Overview', icon: <GridIcon /> }, { id: 'people', label: 'People', icon: <UsersIcon />, badge: 3 }, { id: 'money', label: 'Money', icon: <WalletIcon /> }] }]}
    >
      <GlassPanel title="Your page goes here" note={`Showing ${view}`}><p className="text-sm text-muted-foreground">Put your cards and tables inside the frame.</p></GlassPanel>
    </FloatingShell>
  );
}
```

## Without React

- HTML and htmx: `<bef-glass-panel>`, `<bef-floating-shell>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/floating-shell.json

Source: https://befui.vercel.app/r/floating-shell.json (`files[0].content`).

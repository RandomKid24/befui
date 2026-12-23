# Dock (`dock`)

> Icons that grow toward the pointer, like the macOS dock.

Group: Navigation. See it work: https://befui.vercel.app/#/components/dock

## When to use it

- Frame and navigation. Others for this job: `stretch-nav`, `tabs`, `breadcrumb`, `pagination`, `table-of-contents`.

## Add it

```bash
npx github:RandomKid24/befui add dock
```

```tsx
import { Dock } from '@/components/ui/dock';
```

The file lands in `src/components/ui/dock.tsx`.

## Props

### Dock
macOS-style dock: icons grow toward the pointer and neighbours follow. Labels show on hover.

- `items` (required): `DockItem[]`
- `className`: `string`

## Types

```ts
interface DockItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  onClick?: () => void;
}
```

## Example

```tsx
import { BellIcon, CalendarIcon, HomeIcon, MailIcon, SettingsIcon, UsersIcon } from '@/components/ui/icons';
import { Dock } from '@/components/ui/dock';

export default function DockDemo() {
  return (
    <Dock
      items={[
        { id: 'home', label: 'Home', icon: <HomeIcon /> },
        { id: 'people', label: 'People', icon: <UsersIcon /> },
        { id: 'cal', label: 'Calendar', icon: <CalendarIcon /> },
        { id: 'mail', label: 'Inbox', icon: <MailIcon /> },
        { id: 'bell', label: 'Alerts', icon: <BellIcon /> },
        { id: 'set', label: 'Settings', icon: <SettingsIcon /> },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-dock>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/dock.json

Source: https://befui.vercel.app/r/dock.json (`files[0].content`).

# Bottom navigation (`bottom-nav`)

> Mobile tab bar with icons, labels, an active pill and count badges.

Group: Navigation. See it work: https://befui.vercel.app/#/components/bottom-nav

## When to use it

- Frame and navigation. Others for this job: `dock`, `stretch-nav`, `tabs`, `breadcrumb`, `pagination`.

## Add it

```bash
npx github:RandomKid24/befui add bottom-nav
```

```tsx
import { BottomNav } from '@/components/ui/bottom-nav';
```

The file lands in `src/components/ui/bottom-nav.tsx`. It comes with: [motion-hooks](https://befui.vercel.app/r/motion-hooks.md).

## Props

### BottomNav
Mobile tab bar with icon and label. Controlled with `value` and `onValueChange`. It does not position itself: add `fixed inset-x-0 bottom-0` (and safe-area padding) where you use it.

- `items` (required): `BottomNavItem[]`
- `value` (required): `string`
- `onValueChange` (required): `(id: string) => void`
- `className`: `string`

## Types

```ts
interface BottomNavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  /** Small count on the icon. */
  badge?: number;
}
```

## Example

```tsx
import * as React from 'react';
import { BellIcon, HomeIcon, SearchIcon, UserIcon } from '@/components/ui/icons';
import { BottomNav } from '@/components/ui/bottom-nav';

export default function BottomNavDemo() {
  const [tab, setTab] = React.useState('home');
  return (
    <div className="grid h-64 w-72 grid-rows-[1fr_auto] overflow-hidden rounded-[1.75rem] border-4 border-foreground/80 bg-background">
      <div className="grid place-items-center text-sm font-medium capitalize text-muted-foreground">{tab}</div>
      <BottomNav
        value={tab}
        onValueChange={setTab}
        items={[
          { id: 'home', label: 'Home', icon: <HomeIcon /> },
          { id: 'search', label: 'Search', icon: <SearchIcon /> },
          { id: 'alerts', label: 'Alerts', icon: <BellIcon />, badge: 3 },
          { id: 'profile', label: 'Profile', icon: <UserIcon /> },
        ]}
      />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-bottom-nav>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/bottom-nav.json
- Flutter: `BefNavItem`, `BefBottomNav`, added with `npx github:RandomKid24/befui add bottom-nav --flutter`

Source: https://befui.vercel.app/r/bottom-nav.json (`files[0].content`).

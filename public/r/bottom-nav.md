# Bottom navigation (`bottom-nav`)

> Mobile tab bar with icons, labels, an active pill and count badges.

Group: Navigation. See it work: https://befui.vercel.app/components/bottom-nav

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

const pages: Record<string, [string, [string, string][]]> = {
  home: ['Good morning', [['Stand up', '10:00, everyone'], ['Leave balance', '11 days left'], ['December payslip', 'Ready since yesterday'], ['Kabir Shah', 'Away until 30 December']]],
  search: ['People', [['Aarav Mehta', 'Engineering, Pune'], ['Diya Rao', 'Design, Mumbai'], ['Isha Nair', 'Finance, Pune'], ['Kabir Shah', 'Sales, Bengaluru']]],
  alerts: ['Alerts', [['Leave approved', '2 January, by Meera'], ['New policy', 'Please read it by Friday'], ['Sign in', 'From a new phone, today']]],
  profile: ['Meera Iyer', [['Job', 'Head of People'], ['Office', 'Pune, 3rd floor'], ['Phone', '98200 14410']]],
};

export default function BottomNavDemo() {
  const [tab, setTab] = React.useState('home'), [title, rows] = pages[tab]!;
  return (
    <div className="grid h-64 w-72 grid-rows-[minmax(0,1fr)_auto] overflow-hidden rounded-[1.75rem] border-4 border-foreground/80 bg-background">
      <div className="overflow-auto px-5 py-4">
        <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
        <ul className="mt-3 divide-y text-[13px]">{rows.map(([name, note]) => <li key={name} className="py-2.5"><b className="block truncate font-medium">{name}</b><span className="block truncate text-muted-foreground">{note}</span></li>)}</ul>
      </div>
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

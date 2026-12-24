# Navigation menu (`navigation-menu`)

> Desktop top-bar menu whose items open mega-menu panels, with keyboard and focus handled.

Group: Navigation. See it work: https://befui.vercel.app/components/navigation-menu

## When to use it

- Frame and navigation. Others for this job: `menubar`, `bottom-nav`, `dock`, `stretch-nav`, `tabs`.

## Add it

```bash
npx github:RandomKid24/befui add navigation-menu
```

```tsx
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuTrigger, NavigationMenuContent, NavigationMenuLink, navigationMenuTriggerStyle } from '@/components/ui/navigation-menu';
```

The file lands in `src/components/ui/navigation-menu.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md). npm packages: `@radix-ui/react-navigation-menu`.

## Props

### NavigationMenu
Top-bar menu whose triggers open panels in one shared, resizing viewport. Small screens are the navbar's job.

- `isRootMenu` (required): `boolean`
- `scope` (required): `Scope`
- `children` (required): `React.ReactNode`
- `orientation`: `Orientation | undefined`
- `dir`: `Direction | undefined`
- `activationMode`: `ActivationMode | undefined`. Whether an item is activated automatically or manually
- `rootNavigationMenu` (required): `NavigationMenuElement | null`
- `value`: `string | undefined`
- `onTriggerEnter` (required): `(itemValue: string) => void`
- `onTriggerLeave`: `(() => void) | undefined`
- `onItemSelect` (required): `(itemValue: string) => void`
- `onItemDismiss` (required): `() => void`
- `defaultValue`: `string | undefined`
- `onValueChange`: `{ bivarianceHack(value: string): void }['bivarianceHack'] | undefined`
- `delayDuration`: `number | undefined`. The duration from when the pointer enters the trigger until the tooltip gets opened
- `skipDelayDuration`: `number | undefined`. How much time a user has to enter another trigger without incurring a delay again

Also takes <nav> attributes, the placing and dismiss props of its Radix part.

### NavigationMenuList

Takes <ul> attributes.

### NavigationMenuItem

- `value`: `string | undefined`

Also takes <li> attributes.

### NavigationMenuTrigger

Takes <button> attributes.

### NavigationMenuContent

- `value` (required): `string`

Also takes <div> attributes, the placing and dismiss props of its Radix part.

### NavigationMenuLink
A link inside a panel, or a plain top-level link (pass `className={navigationMenuTriggerStyle}` for one that looks like a trigger).

- `active`: `boolean | undefined`
- `onSelect`: `{ bivarianceHack(event: Event): void }['bivarianceHack'] | undefined`

Also takes <a> attributes.

## Example

```tsx
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle } from '@/components/ui/navigation-menu';

const products = [
  { title: 'Analytics', text: 'Traffic, funnels and reports in one place.' },
  { title: 'Automations', text: 'Run steps when something changes.' },
  { title: 'Integrations', text: 'Connect the tools your team already uses.' },
];

export default function NavigationMenuDemo() {
  return (
    <div className="w-full rounded-xl border bg-card">
      <div className="relative z-10 flex items-center gap-4 border-b px-4 py-2">
        <b className="font-semibold tracking-tight">Northwind</b>
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Products</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-80 gap-1">
                  {products.map((p) => (
                    <li key={p.title}>
                      <NavigationMenuLink href={`#${p.title.toLowerCase()}`}>
                        <span className="block font-medium">{p.title}</span>
                        <span className="block text-[13px] text-muted-foreground">{p.text}</span>
                      </NavigationMenuLink>
                    </li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-64 gap-1">
                  <li><NavigationMenuLink href="#docs">Documentation</NavigationMenuLink></li>
                  <li><NavigationMenuLink href="#guides">Guides</NavigationMenuLink></li>
                  <li><NavigationMenuLink href="#changelog">Changelog</NavigationMenuLink></li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink href="#pricing" className={navigationMenuTriggerStyle}>Pricing</NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>
      <div className="grid min-h-60 content-center gap-3 px-8 py-10">
        <h3 className="max-w-sm text-3xl font-semibold tracking-tight text-balance">See what sells, and why</h3>
        <p className="max-w-sm text-sm text-muted-foreground">Connect your shop and get one page with the numbers that matter this week.</p>
      </div>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-navigation-menu>`, `<bef-navigation-menu-list>`, `<bef-navigation-menu-item>`, `<bef-navigation-menu-trigger>`, `<bef-navigation-menu-content>`, `<bef-navigation-menu-link>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/navigation-menu.json

Source: https://befui.vercel.app/r/navigation-menu.json (`files[0].content`).

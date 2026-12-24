# Navbar (`navbar`)

> Top bar with brand, links and actions that folds into a menu on small screens.

Group: Navigation. See it work: https://befui.vercel.app/components/navbar

## When to use it

- Frame and navigation. Others for this job: `navigation-menu`, `menubar`, `bottom-nav`, `dock`, `stretch-nav`.

## Add it

```bash
npx github:RandomKid24/befui add navbar
```

```tsx
import { Navbar } from '@/components/ui/navbar';
```

The file lands in `src/components/ui/navbar.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### Navbar
Top bar: brand on the left, links in the middle, actions (buttons, user menu) on the right. Below `md` the links fold into a menu button. Add `sticky top-0` via className to pin it.

- `brand` (required): `React.ReactNode`
- `links` (required): `NavLink[]`
- `actions`: `React.ReactNode`
- `className`: `string`

## Types

```ts
interface NavLink {
  label: string;
  href: string;
  active?: boolean;
}
```

## Example

```tsx
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/ui/navbar';

export default function NavbarDemo() {
  return (
    <div className="w-full overflow-hidden rounded-xl border bg-card">
      <Navbar
        className="static"
        brand={<><span className="grid size-6 place-items-center rounded-md bg-primary text-xs text-primary-foreground">B</span>Beforth</>}
        links={[
          { label: 'Products', href: '#products', active: true },
          { label: 'Solutions', href: '#solutions' },
          { label: 'Pricing', href: '#pricing' },
          { label: 'Docs', href: '#docs' },
        ]}
        actions={<><Button variant="ghost" size="sm">Sign in</Button><Button size="sm">Get started</Button></>}
      />
      <div className="grid gap-3 border-t bg-muted/40 px-6 py-12 sm:px-10">
        <h3 className="max-w-md text-3xl font-semibold tracking-tight text-balance">Payroll that is done before lunch</h3>
        <p className="max-w-md text-sm text-muted-foreground">Hours, leave and tax come together by themselves. You check one page and press pay.</p>
        <div className="mt-2 flex gap-2"><Button>Try it for 30 days</Button><Button variant="outline">See the prices</Button></div>
      </div>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-navbar>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/navbar.json
- Flutter: `BefAppBar`, `BefAppBarAction`, added with `npx github:RandomKid24/befui add navbar --flutter`

Source: https://befui.vercel.app/r/navbar.json (`files[0].content`).

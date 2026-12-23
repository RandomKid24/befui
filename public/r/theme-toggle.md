# Theme toggle (`theme-toggle`)

> Icon button that flips light and dark mode with a circular reveal and remembers the choice. Also exports a useTheme hook.

Group: Inputs. See it work: https://befui.vercel.app/#/components/theme-toggle

## When to use it

- Buttons. Others for this job: `button`, `split-button` (one action and its relatives), `fab` (round, on mobile), `copy-button`.

## Add it

```bash
npx github:RandomKid24/befui add theme-toggle
```

```tsx
import { ThemeToggle, useTheme } from '@/components/ui/theme-toggle';
```

The file lands in `src/components/ui/theme-toggle.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md).

## Props

### ThemeToggle
Icon button that flips light and dark mode with a circular reveal. Drop it in a Topbar.

- `className`: `string`

## Functions

- `useTheme()`: Current theme and a setter. Toggles the `dark` class on <html> and remembers the choice in localStorage under "theme". Pass the click event to `toggle` and the new theme spreads from the clicked element.

## Example

```tsx
import { ThemeToggle } from '@/components/ui/theme-toggle';

export default function ThemeToggleDemo() {
  return <ThemeToggle />;
}
```

## Without React

- HTML and htmx: `<bef-theme-toggle>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/theme-toggle.json
- Flutter: `BefThemeToggle`, added with `npx github:RandomKid24/befui add theme-toggle --flutter`

Source: https://befui.vercel.app/r/theme-toggle.json (`files[0].content`).

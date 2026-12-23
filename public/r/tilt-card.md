# Tilt card (`tilt-card`)

> 3D card that tilts toward the cursor with a moving sheen.

Group: Motion. See it work: https://befui.vercel.app/#/components/tilt-card

## When to use it

- Marketing and polish. Others for this job: `confetti`, `motion-hooks`, `landing-sections` (hero, features, stats, FAQ, footer), `marquee`, `reveal`.

## Add it

```bash
npx github:RandomKid24/befui add tilt-card
```

```tsx
import { TiltCard } from '@/components/ui/tilt-card';
```

The file lands in `src/components/ui/tilt-card.tsx`.

## Props

### TiltCard
Card that tilts toward the cursor in 3D with a moving sheen.

- `max`: `number`, default `10`

Also takes <div> attributes.

## Example

```tsx
import { TiltCard } from '@/components/ui/tilt-card';

export default function TiltCardDemo() {
  return (
    <TiltCard className="w-64 bg-primary text-primary-foreground">
      <p className="text-xs uppercase tracking-widest text-primary-foreground/70">Employee ID</p>
      <p className="mt-6 text-xl font-semibold">Aarav Mehta</p>
      <p className="text-sm text-primary-foreground/80">Engineering · EMP-0142</p>
    </TiltCard>
  );
}
```

## Without React

- HTML and htmx: `<bef-tilt-card>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/tilt-card.json

Source: https://befui.vercel.app/r/tilt-card.json (`files[0].content`).

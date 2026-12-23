# Confetti (`confetti`)

> Burst of confetti from any button, or call fireConfetti(x, y) yourself.

Group: Motion. See it work: https://befui.vercel.app/#/components/confetti

## When to use it

- Marketing and polish. Others for this job: `motion-hooks`, `landing-sections` (hero, features, stats, FAQ, footer), `marquee`, `reveal`, `typewriter`.

## Add it

```bash
npx github:RandomKid24/befui add confetti
```

```tsx
import { Confetti, fireConfetti } from '@/components/ui/confetti';
```

The file lands in `src/components/ui/confetti.tsx`.

## Props

### Confetti
Wraps a button (or any element) so a click fires confetti from it.

- `children` (required): `React.ReactElement<{ onClick?: (e: React.MouseEvent) => void }>`

## Functions

- `fireConfetti(x = innerWidth / 2, y = innerHeight / 2, count = 40)`: Burst of confetti from a point. `fire(x, y)` defaults to the middle of the screen; each call is independent and cleans itself up.

## Example

```tsx
import { Button } from '@/components/ui/button';
import { Confetti } from '@/components/ui/confetti';
import { SparkleIcon } from '@/components/ui/icons';

export default function ConfettiDemo() {
  return (
    <Confetti>
      <Button size="lg"><SparkleIcon /> Approve all</Button>
    </Confetti>
  );
}
```

## Without React

- HTML and htmx: `<bef-confetti>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/confetti.json

Source: https://befui.vercel.app/r/confetti.json (`files[0].content`).

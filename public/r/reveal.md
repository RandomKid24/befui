# Reveal (`reveal`)

> Scroll-in fade-up wrapper, a group that brings cards in one after another, and a blur-in headline. One IntersectionObserver each.

Group: Motion. See it work: https://befui.vercel.app/#/components/reveal

## When to use it

- Marketing and polish. Others for this job: `typewriter`, `shimmer-text`, `border-beam`, `spotlight-card`, `tilt-card`.

## Add it

```bash
npx github:RandomKid24/befui add reveal
```

```tsx
import { Reveal, RevealGroup, TextReveal } from '@/components/ui/reveal';
```

The file lands in `src/components/ui/reveal.tsx`.

## Props

### Reveal
Fades and lifts its children in when they scroll into view. Wrap a list item and pass `delay` for a stagger.

- `delay`: `number`, default `0`
- `y`: `number`, default `16`

Also takes <div> attributes.

### RevealGroup
Brings a set of cards in one after another, in the order they are written (reading order). Give it the grid classes.

- `step`: `number`, default `60`
- `y`: `number`, default `24`

Also takes <div> attributes.

### TextReveal
Headline that reveals word by word with a blur-to-sharp effect.

- `text` (required): `string`
- `className`: `string`
- `step`: `number`, default `60`

## Example

```tsx
import { Reveal, RevealGroup, TextReveal } from '@/components/ui/reveal';

export default function RevealDemo() {
  return (
    <div className="grid w-full max-w-lg gap-6">
      <TextReveal text="People software that gets out of the way." className="text-3xl font-semibold tracking-tight" />
      <div className="grid gap-3">
        {['Hire', 'Onboard', 'Pay'].map((t, i) => (
          <Reveal key={t} delay={i * 120} className="rounded-lg border bg-card p-4 text-sm font-medium">
            {i + 1}. {t}
          </Reveal>
        ))}
      </div>
      <RevealGroup className="grid grid-cols-3 gap-3">
        {['Open roles', 'In interview', 'Offers out', 'Joined', 'On leave', 'Leaving'].map((t, i) => (
          <div key={t} className="rounded-lg border bg-card p-3"><p className="text-2xl font-semibold tabular-nums">{[6, 14, 3, 9, 4, 1][i]}</p><p className="text-xs text-muted-foreground">{t}</p></div>
        ))}
      </RevealGroup>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-reveal>`, `<bef-reveal-group>`, `<bef-text-reveal>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/reveal.json

Source: https://befui.vercel.app/r/reveal.json (`files[0].content`).

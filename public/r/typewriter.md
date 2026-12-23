# Typewriter (`typewriter`)

> Types, holds and deletes phrases in a loop. Static for reduced motion.

Group: Motion. See it work: https://befui.vercel.app/#/components/typewriter

## When to use it

- Marketing and polish. Others for this job: `shimmer-text`, `border-beam`, `spotlight-card`, `tilt-card`, `confetti`.

## Add it

```bash
npx github:RandomKid24/befui add typewriter
```

```tsx
import { Typewriter } from '@/components/ui/typewriter';
```

The file lands in `src/components/ui/typewriter.tsx`.

## Props

### Typewriter
Types each phrase, holds, deletes it and moves on. Pass one phrase for a one-off type-in. Static text for reduced motion.

- `phrases` (required): `string[]`
- `speed`: `number`, default `55`. Milliseconds per character
- `hold`: `number`, default `1400`
- `loop`: `boolean`, default `true`
- `className`: `string`

## Example

```tsx
import { Typewriter } from '@/components/ui/typewriter';

export default function TypewriterDemo() {
  return (
    <p className="text-2xl font-semibold tracking-tight">
      Built for <Typewriter className="text-primary" phrases={['HR teams', 'finance leads', 'people managers', 'growing startups']} />
    </p>
  );
}
```

## Without React

- HTML and htmx: `<bef-typewriter>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/typewriter.json
- Flutter: `BefTypewriter`, added with `npx github:RandomKid24/befui add typewriter --flutter`

Source: https://befui.vercel.app/r/typewriter.json (`files[0].content`).

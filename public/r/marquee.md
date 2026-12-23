# Marquee (`marquee`)

> Endless logo or tag scroll with edge fade. Pauses on hover.

Group: Motion. See it work: https://befui.vercel.app/#/components/marquee

## When to use it

- Marketing and polish. Others for this job: `reveal`, `typewriter`, `shimmer-text`, `border-beam`, `spotlight-card`.

## Add it

```bash
npx github:RandomKid24/befui add marquee
```

```tsx
import { Marquee } from '@/components/ui/marquee';
```

The file lands in `src/components/ui/marquee.tsx`.

## Props

### Marquee
Endless horizontal scroll with soft edge fade. Pauses on hover.

- `children` (required): `React.ReactNode`
- `speed`: `number`, default `30`. Seconds per loop
- `reverse`: `boolean`, default `false`
- `className`: `string`

## Example

```tsx
import { Marquee } from '@/components/ui/marquee';

const brands = ['Acme', 'Northwind', 'Globex', 'Initech', 'Umbrella', 'Hooli', 'Stark'];

export default function MarqueeDemo() {
  return (
    <div className="grid w-full gap-4">
      <Marquee>
        {brands.map((b) => <span key={b} className="text-lg font-semibold tracking-tight text-muted-foreground">{b}</span>)}
      </Marquee>
      <Marquee reverse speed={40}>
        {brands.map((b) => <span key={b} className="rounded-full border px-4 py-1.5 text-sm">{b}</span>)}
      </Marquee>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-marquee>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/marquee.json
- Flutter: `BefMarquee`, added with `npx github:RandomKid24/befui add marquee --flutter`

Source: https://befui.vercel.app/r/marquee.json (`files[0].content`).

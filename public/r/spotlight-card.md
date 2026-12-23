# Spotlight card (`spotlight-card`)

> Card with a glow and border highlight that follow the cursor.

Group: Motion. See it work: https://befui.vercel.app/#/components/spotlight-card

## When to use it

- Marketing and polish. Others for this job: `tilt-card`, `confetti`, `motion-hooks`, `landing-sections` (hero, features, stats, FAQ, footer), `marquee`.

## Add it

```bash
npx github:RandomKid24/befui add spotlight-card
```

```tsx
import { SpotlightCard } from '@/components/ui/spotlight-card';
```

The file lands in `src/components/ui/spotlight-card.tsx`.

## Props

### SpotlightCard
Card with a soft glow and border highlight that follow the cursor.

Takes <div> attributes.

## Example

```tsx
import { BarChartIcon, ShieldIcon, ZapIcon } from '@/components/ui/icons';
import { SpotlightCard } from '@/components/ui/spotlight-card';

const items = [
  { icon: ZapIcon, t: 'Fast', d: 'Approvals in one click.' },
  { icon: ShieldIcon, t: 'Secure', d: 'Role-based access everywhere.' },
  { icon: BarChartIcon, t: 'Insightful', d: 'Reports without a spreadsheet.' },
];

export default function SpotlightCardDemo() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-3">
      {items.map(({ icon: I, t, d }) => (
        <SpotlightCard key={t}>
          <I className="size-5 text-primary" />
          <h3 className="mt-3 text-sm font-semibold">{t}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{d}</p>
        </SpotlightCard>
      ))}
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-spotlight-card>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/spotlight-card.json

Source: https://befui.vercel.app/r/spotlight-card.json (`files[0].content`).

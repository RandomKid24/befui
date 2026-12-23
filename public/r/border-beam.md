# Border beam (`border-beam`)

> A light beam that circles the border. For pricing cards and featured content.

Group: Motion. See it work: https://befui.vercel.app/#/components/border-beam

## When to use it

- Marketing and polish. Others for this job: `spotlight-card`, `tilt-card`, `confetti`, `motion-hooks`, `landing-sections` (hero, features, stats, FAQ, footer).

## Add it

```bash
npx github:RandomKid24/befui add border-beam
```

```tsx
import { BorderBeam } from '@/components/ui/border-beam';
```

The file lands in `src/components/ui/border-beam.tsx`.

## Props

### BorderBeam
Wrapper with a light beam that travels around the border. Great for a featured card or primary CTA.

- `duration`: `number`, default `4`

Also takes <div> attributes.

## Example

```tsx
import { BorderBeam } from '@/components/ui/border-beam';
import { Button } from '@/components/ui/button';

export default function BorderBeamDemo() {
  return (
    <BorderBeam className="w-72">
      <div className="grid gap-3 p-6">
        <span className="text-xs font-medium text-primary">Most popular</span>
        <p className="text-3xl font-semibold tracking-tight">₹499<span className="text-sm font-normal text-muted-foreground"> /seat</span></p>
        <p className="text-sm text-muted-foreground">Payroll, leave and attendance for growing teams.</p>
        <Button>Start free trial</Button>
      </div>
    </BorderBeam>
  );
}
```

## Without React

- HTML and htmx: `<bef-border-beam>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/border-beam.json

Source: https://befui.vercel.app/r/border-beam.json (`files[0].content`).

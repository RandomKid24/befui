# Landing sections (`landing-sections`)

> Marketing page parts: Hero, LogoStrip, FeatureGrid, StatsStrip, Faq, CtaBanner and SiteFooter. Stack them with a Navbar.

Group: Layout. See it work: https://befui.vercel.app/#/components/landing-sections

## When to use it

- Marketing and polish (hero, features, stats, FAQ, footer). Others for this job: `marquee`, `reveal`, `typewriter`, `shimmer-text`, `border-beam`.

## Add it

```bash
npx github:RandomKid24/befui add landing-sections
```

```tsx
import { Hero, FeatureGrid, LogoStrip, StatsStrip, Faq, CtaBanner, SiteFooter } from '@/components/ui/landing-sections';
```

The file lands in `src/components/ui/landing-sections.tsx`. It comes with: [accordion](https://befui.vercel.app/r/accordion.md).

## Props

### Hero
Marketing page building blocks. Stack them in a page: Hero, LogoStrip, FeatureGrid, StatsStrip, Faq, CtaBanner, SiteFooter.

- `eyebrow`: `React.ReactNode`
- `title` (required): `React.ReactNode`
- `description`: `React.ReactNode`
- `actions`: `React.ReactNode`
- `media`: `React.ReactNode`
- `align`: `'center' | 'left'`, default `'center'`
- `className`: `string`

### FeatureGrid

- `title`: `string`
- `description`: `string`
- `features` (required): `Feature[]`
- `columns`: `2 | 3 | 4`, default `3`
- `className`: `string`

### LogoStrip

- `title`: `string`, default `'Trusted by teams at'`
- `logos` (required): `string[]`
- `className`: `string`

### StatsStrip

- `stats` (required): `{ value: string; label: string }[]`
- `className`: `string`

### Faq

- `title`: `string`, default `'Frequently asked questions'`
- `items` (required): `AccordionItem[]`
- `className`: `string`

### CtaBanner

- `title` (required): `string`
- `description`: `string`
- `actions`: `React.ReactNode`
- `className`: `string`

### SiteFooter

- `brand` (required): `React.ReactNode`
- `tagline`: `string`
- `columns` (required): `FooterColumn[]`
- `legal`: `React.ReactNode`
- `className`: `string`

## Types

```ts
interface Feature {
  icon?: React.ReactNode;
  title: string;
  description: string;
}

interface AccordionItem {
  id: string;
  title: React.ReactNode;
  content: React.ReactNode;
}

interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}
```

## Example

```tsx
import { Button } from '@/components/ui/button';
import { BarChartIcon, LockIcon, ZapIcon } from '@/components/ui/icons';
import { CtaBanner, FeatureGrid, Hero, StatsStrip } from '@/components/ui/landing-sections';

export default function LandingSectionsDemo() {
  return (
    <div className="w-full">
      <Hero
        eyebrow="New: payroll in one click"
        title="Run your people ops without the spreadsheet"
        description="Leave, attendance and payroll for growing teams."
        actions={<><Button size="lg">Start free</Button><Button size="lg" variant="outline">Book a demo</Button></>}
        className="py-10"
      />
      <StatsStrip stats={[{ value: '4,200+', label: 'Teams' }, { value: '99.98%', label: 'Uptime' }, { value: '12 min', label: 'Setup' }, { value: '4.8/5', label: 'Rating' }]} />
      <FeatureGrid
        title="Everything in one place"
        features={[
          { icon: <ZapIcon />, title: 'Fast', description: 'Approve leave and run payroll in a couple of clicks.' },
          { icon: <BarChartIcon />, title: 'Clear reports', description: 'Headcount, cost and attendance without exports.' },
          { icon: <LockIcon />, title: 'Secure', description: 'Role-based access, audit log and SSO.' },
        ]}
      />
      <CtaBanner title="Ready to switch?" description="Import your team in minutes." actions={<Button variant="secondary" size="lg">Get started</Button>} />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-hero>`, `<bef-feature-grid>`, `<bef-logo-strip>`, `<bef-stats-strip>`, `<bef-faq>`, `<bef-cta-banner>`, `<bef-site-footer>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/landing-sections.json

Source: https://befui.vercel.app/r/landing-sections.json (`files[0].content`).

# Stat card (`stat-card`)

> KPI tile with value, trend delta and a sparkline slot.

Group: Charts. See it work: https://befui.vercel.app/#/components/stat-card

## When to use it

- One number and its status. Others for this job: `kpi-strip` (several numbers in one row), `gauge`, `range-gauge` (poor, fair, good), `progress`, `progress-ring`.

## Add it

```bash
npx github:RandomKid24/befui add stat-card
```

```tsx
import { StatCard } from '@/components/ui/stat-card';
```

The file lands in `src/components/ui/stat-card.tsx`. It comes with: [card](https://befui.vercel.app/r/card.md), [icons](https://befui.vercel.app/r/icons.md), [number-ticker](https://befui.vercel.app/r/number-ticker.md).

## Props

### StatCard

- `label` (required): `string`
- `value` (required): `React.ReactNode`
- `delta`: `number`. Percent change. Positive renders green, negative red
- `deltaLabel`: `string`, default `'vs last month'`
- `icon`: `React.ReactNode`
- `chart`: `React.ReactNode`
- `className`: `string`

## Example

```tsx
import { IndianRupeeIcon, MegaphoneIcon, UsersIcon } from '@/components/ui/icons';
import { Sparkline } from '@/components/ui/charts';
import { StatCard } from '@/components/ui/stat-card';

export default function StatCardDemo() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-3">
      <StatCard label="Headcount" value="142" delta={4.2} icon={<UsersIcon />} chart={<Sparkline data={[3, 4, 4, 5, 6, 6, 8, 9]} />} />
      <StatCard label="Revenue" value="₹48.2L" delta={12.5} icon={<IndianRupeeIcon />} chart={<Sparkline data={[2, 3, 2.5, 4, 5, 4.6, 6, 7]} className="text-success" />} />
      <StatCard label="Open leads" value="64" delta={-3.1} icon={<MegaphoneIcon />} chart={<Sparkline data={[8, 7, 7.5, 6, 6.2, 5, 5.4, 4]} className="text-destructive" />} />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-stat-card>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/stat-card.json
- Flutter: `BefStatCard`, added with `npx github:RandomKid24/befui add stat-card --flutter`

Source: https://befui.vercel.app/r/stat-card.json (`files[0].content`).

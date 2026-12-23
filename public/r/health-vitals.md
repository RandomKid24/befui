# Health vitals (`health-vitals`)

> Heart rate drawn from your readings with low and high, a list of other measurements, and a water counter.

Group: Charts. See it work: https://befui.vercel.app/#/components/health-vitals

## When to use it

- Is it up, is it healthy. Others for this job: `token-usage-chart`, `uptime-bar`, `status-page`, `log-viewer`, `webhook-log`.

## Add it

```bash
npx github:RandomKid24/befui add health-vitals
```

```tsx
import { HealthVitals } from '@/components/ui/health-vitals';
```

The file lands in `src/components/ui/health-vitals.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md).

## Props

### HealthVitals
Heart rate from real readings (newest last), other measurements, and a water counter. It shows data; it does not judge it.

- `heartRate` (required): `number[]`. Heart rate readings in bpm, oldest first. Add to the array and the line moves
- `readings` (required): `VitalReading[]`
- `water` (required): `number`
- `waterGoal`: `number`, default `8`
- `onWaterChange` (required): `(glasses: number) => void`
- `updatedAt`: `string`. When the newest reading was taken, as you want it shown
- `className`: `string`

## Types

```ts
interface VitalReading { label: string; value: string; unit?: string; /** Short context, like "Usual 60 to 100". */ note?: string }
```

## Example

```tsx
import * as React from 'react';
import { HealthVitals } from '@/components/ui/health-vitals';

// Demo data
export default function HealthVitalsDemo() {
  const [water, setWater] = React.useState(5);
  return (
    <HealthVitals
      heartRate={[64, 66, 63, 70, 78, 74, 69, 65, 62, 64, 71, 68, 63]}
      updatedAt="Demo readings, last at 09:40"
      readings={[{ label: 'Blood oxygen', value: '98', unit: '%' }, { label: 'Blood pressure', value: '118/76', unit: 'mmHg' }, { label: 'Sleep', value: '6h 30m', note: 'Last night' }, { label: 'Steps', value: '2,140', note: 'Goal 6,000' }]}
      water={water}
      onWaterChange={setWater}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-health-vitals>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/health-vitals.json

Source: https://befui.vercel.app/r/health-vitals.json (`files[0].content`).

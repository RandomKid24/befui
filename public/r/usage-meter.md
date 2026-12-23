# Usage meter (`usage-meter`)

> Plan usage rows for a billing page: used of limit, percent, blue to amber to red as it fills, overage spelled out, unlimited rows.

Group: Charts. See it work: https://befui.vercel.app/#/components/usage-meter

## When to use it

- Is it up, is it healthy (plan limits). Others for this job: `health-vitals`, `token-usage-chart`, `uptime-bar`, `status-page`, `log-viewer`.

## Add it

```bash
npx github:RandomKid24/befui add usage-meter
```

```tsx
import { UsageMeter } from '@/components/ui/usage-meter';
```

The file lands in `src/components/ui/usage-meter.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### UsageMeter
Plan usage rows for a billing page: each measure is a bar with "used of limit", a percent, and a colour that moves from blue to amber at 80% to red at 100%. Past the limit the bar fills and the overage is spelled out. Rows without a limit read "Unlimited".

- `items` (required): `UsageItem[]`
- `className`: `string`

## Types

```ts
interface UsageItem {
  label: string;
  used: number;
  /** Plan limit. Leave out for unlimited. */
  limit?: number;
  unit?: string;
  /** Extra units allowed past the limit at a price, shown as a second segment. */
  overage?: number;
}
```

## Example

```tsx
import { UsageMeter } from '@/components/ui/usage-meter';

export default function UsageMeterDemo() {
  return (
    <UsageMeter
      className="w-96 max-w-full"
      items={[
        { label: 'API calls', used: 412000, limit: 1000000 },
        { label: 'Storage', used: 83, limit: 100, unit: 'GB' },
        { label: 'Team seats', used: 12, limit: 10, overage: 5 },
        { label: 'Bandwidth', used: 2.4, unit: 'TB' },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-usage-meter>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/usage-meter.json

Source: https://befui.vercel.app/r/usage-meter.json (`files[0].content`).

# Uptime bar (`uptime-bar`)

> Status-page strip with one tick per day in green, amber or red, the uptime percentage and an incident note on hover.

Group: Charts. See it work: https://befui.vercel.app/#/components/uptime-bar

## When to use it

- Shows: A status-page strip: one tick per day showing if a service was healthy.
- Read it: Green is up, amber is slow or partly down, red is down. The percentage is how much of the period was healthy. Hover a tick for the date and what happened.
- Use it for: Service status pages, monitoring dashboards.
- Skip it when: Short or irregular monitoring data. Use a line chart of response time.

## Add it

```bash
npx github:RandomKid24/befui add uptime-bar
```

```tsx
import { UptimeBar } from '@/components/ui/uptime-bar';
```

The file lands in `src/components/ui/uptime-bar.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### UptimeBar
Status-page bar: one thin tick per day (or hour), green, amber or red, with the uptime percentage on top. Ticks pop in left to right on scroll; hover a tick for its date and incident note. Use one per service.

- `name` (required): `string`
- `days` (required): `UptimeDay[]`
- `className`: `string`

## Types

```ts
interface UptimeDay {
  /** Shown in the tooltip, e.g. "12 Oct". */
  date: string;
  status: 'up' | 'degraded' | 'down';
  /** What happened, shown in the tooltip for degraded and down days. */
  note?: string;
}
```

## Example

```tsx
import { UptimeBar, type UptimeDay } from '@/components/ui/uptime-bar';

const days = (bad: Record<number, UptimeDay['status']>): UptimeDay[] => Array.from({ length: 60 }, (_, i) => ({ date: `${60 - i} days ago`, status: bad[i] ?? 'up', note: bad[i] === 'down' ? 'Outage: database failover took 22 minutes' : bad[i] === 'degraded' ? 'Slow responses for some users' : undefined }));

export default function UptimeBarDemo() {
  return (
    <div className="grid w-[36rem] max-w-full gap-6">
      <UptimeBar name="API" days={days({ 14: 'degraded', 41: 'down' })} />
      <UptimeBar name="Dashboard" days={days({ 22: 'degraded', 23: 'degraded', 58: 'degraded' })} />
      <UptimeBar name="Webhooks" days={days({})} />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-uptime-bar>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/uptime-bar.json
- Flutter: `BefUptimeDay`, `BefUptimeBar`, added with `npx github:RandomKid24/befui add uptime-bar --flutter`

Source: https://befui.vercel.app/r/uptime-bar.json (`files[0].content`).

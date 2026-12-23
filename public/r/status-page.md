# Status page (`status-page`)

> A public status page: an all-systems banner worked out from each service, 90-day uptime bars and incident history with updates.

Group: Display. See it work: https://befui.vercel.app/#/components/status-page

## When to use it

- Is it up, is it healthy. Others for this job: `log-viewer`, `webhook-log`, `usage-meter` (plan limits), `health-vitals`, `token-usage-chart`.

## Add it

```bash
npx github:RandomKid24/befui add status-page
```

```tsx
import { StatusPage } from '@/components/ui/status-page';
```

The file lands in `src/components/ui/status-page.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md), [uptime-bar](https://befui.vercel.app/r/uptime-bar.md).

## Props

### StatusPage
A public status page: one banner that says whether everything works (worked out from each service's latest day), an uptime bar per service, and the incident history with its updates.

- `title`: `string`, default `'System status'`
- `services` (required): `StatusService[]`
- `incidents`: `StatusIncident[]`, default `[]`
- `className`: `string`

## Types

```ts
interface StatusService {
  name: string;
  days: UptimeDay[];
  description?: string;
}

interface UptimeDay {
  /** Shown in the tooltip, e.g. "12 Oct". */
  date: string;
  status: 'up' | 'degraded' | 'down';
  /** What happened, shown in the tooltip for degraded and down days. */
  note?: string;
}

interface StatusIncident {
  id: string;
  title: string;
  /** `investigating`, `identified`, `monitoring` or `resolved`. */
  state: 'investigating' | 'identified' | 'monitoring' | 'resolved';
  /** Latest update first. */
  updates: { time: string; text: string }[];
}
```

## Example

```tsx
import { StatusPage } from '@/components/ui/status-page';
import type { UptimeDay } from '@/components/ui/uptime-bar';

const days = (bad: Record<number, UptimeDay['status']>, notes: Record<number, string> = {}): UptimeDay[] =>
  Array.from({ length: 60 }, (_, i) => ({ date: `Day ${i - 59}`, status: bad[i] ?? 'up', note: notes[i] }));

export default function StatusPageDemo() {
  return (
    <StatusPage
      className="w-[42rem] max-w-full"
      title="Acme status"
      services={[
        { name: 'API', description: 'REST and GraphQL', days: days({ 22: 'degraded', 41: 'down' }, { 22: 'Elevated latency', 41: 'Database failover' }) },
        { name: 'Dashboard', days: days({ 41: 'degraded' }, { 41: 'Slow loads during failover' }) },
        { name: 'Webhooks', days: days({ 59: 'degraded' }, { 59: 'Delayed deliveries' }) },
      ]}
      incidents={[
        { id: 'i1', title: 'Delayed webhook deliveries', state: 'monitoring', updates: [{ time: '2 days ago, 10:40', text: 'A fix is in place. We are watching the queue drain.' }, { time: '2 days ago, 09:55', text: 'Webhook deliveries are delayed by up to 20 minutes.' }] },
        { id: 'i2', title: 'Database failover', state: 'resolved', updates: [{ time: '18 days ago, 14:20', text: 'Resolved. All services are back to normal.' }, { time: '18 days ago, 13:42', text: 'The primary database failed over. API requests are failing.' }] },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-status-page>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/status-page.json

Source: https://befui.vercel.app/r/status-page.json (`files[0].content`).

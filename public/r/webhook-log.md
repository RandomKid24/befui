# Webhook log (`webhook-log`)

> Recent webhook deliveries with status, time and duration. Open one for request and response bodies; failed ones can be resent.

Group: Tables. See it work: https://befui.vercel.app/#/components/webhook-log

## When to use it

- Is it up, is it healthy. Others for this job: `usage-meter` (plan limits), `health-vitals`, `token-usage-chart`, `uptime-bar`, `status-page`.
- Developer settings. Others for this job: `kv-editor`, `api-key-manager`, `feature-flag-table`.

## Add it

```bash
npx github:RandomKid24/befui add webhook-log
```

```tsx
import { WebhookLog } from '@/components/ui/webhook-log';
```

The file lands in `src/components/ui/webhook-log.tsx`. It comes with: [badge](https://befui.vercel.app/r/badge.md), [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md).

## Props

### WebhookLog
Recent webhook deliveries, newest first: event name, status code, time, how long it took. Click one for the request and response bodies; failed ones get a Resend button that calls `onResend`. Filter to failures with the toggle at the top.

- `deliveries` (required): `WebhookDelivery[]`
- `onResend`: `(id: string) => void`
- `className`: `string`

## Types

```ts
interface WebhookDelivery {
  id: string;
  event: string;
  /** HTTP status your endpoint answered with. 0 means no answer (timeout). */
  status: number;
  /** When it was sent, already formatted. */
  time: string;
  /** How long your endpoint took, in milliseconds. */
  duration?: number;
  attempt?: number;
  url?: string;
  request?: string;
  response?: string;
}
```

## Example

```tsx
import { WebhookLog } from '@/components/ui/webhook-log';

export default function WebhookLogDemo() {
  return (
    <WebhookLog
      className="w-[42rem] max-w-full"
      onResend={() => {}}
      deliveries={[
        { id: 'd1', event: 'invoice.paid', status: 200, time: '2 min ago', duration: 142, url: 'https://api.acme.co/hooks', request: '{\n  "id": "evt_1",\n  "type": "invoice.paid",\n  "amount": 4999\n}', response: '{ "ok": true }' },
        { id: 'd2', event: 'customer.created', status: 200, time: '14 min ago', duration: 98, request: '{ "id": "evt_2", "type": "customer.created" }', response: '{ "ok": true }' },
        { id: 'd3', event: 'payment.failed', status: 500, time: '1 hr ago', duration: 1210, attempt: 3, url: 'https://api.acme.co/hooks', request: '{ "id": "evt_3", "type": "payment.failed" }', response: 'Internal Server Error' },
        { id: 'd4', event: 'subscription.updated', status: 0, time: '3 hr ago', attempt: 5, request: '{ "id": "evt_4", "type": "subscription.updated" }' },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-webhook-log>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/webhook-log.json

Source: https://befui.vercel.app/r/webhook-log.json (`files[0].content`).

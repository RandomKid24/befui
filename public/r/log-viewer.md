# Log viewer (`log-viewer`)

> Terminal-style log pane: coloured levels with counts as filters, search with marked matches, and a Follow switch that tracks new lines.

Group: Tables. See it work: https://befui.vercel.app/#/components/log-viewer

## When to use it

- Is it up, is it healthy. Others for this job: `webhook-log`, `usage-meter` (plan limits), `health-vitals`, `token-usage-chart`, `uptime-bar`.

## Add it

```bash
npx github:RandomKid24/befui add log-viewer
```

```tsx
import { LogViewer } from '@/components/ui/log-viewer';
```

The file lands in `src/components/ui/log-viewer.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### LogViewer
A terminal-style log pane: time, coloured level, source and message per line. Filter by level, search the text (matches are marked), and Follow keeps the newest line in view as lines are added, turning itself off if you scroll up to read.

- `lines` (required): `LogLine[]`
- `height`: `number`, default `288`
- `className`: `string`

## Types

```ts
interface LogLine { time: string; level: LogLevel; message: string; source?: string }

type LogLevel = 'debug' | 'info' | 'warn' | 'error';
```

## Example

```tsx
import { LogViewer, type LogLine } from '@/components/ui/log-viewer';

const lines: LogLine[] = [
  { time: '10:42:01', level: 'info', source: 'api', message: 'Server listening on :8080' },
  { time: '10:42:03', level: 'debug', source: 'db', message: 'Pool opened with 10 connections' },
  { time: '10:42:09', level: 'info', source: 'api', message: 'GET /orders 200 42ms' },
  { time: '10:42:11', level: 'warn', source: 'cache', message: 'Redis latency 310ms, above the 200ms budget' },
  { time: '10:42:14', level: 'info', source: 'api', message: 'POST /orders 201 118ms' },
  { time: '10:42:20', level: 'error', source: 'payments', message: 'Charge failed for order 4471: card_declined' },
  { time: '10:42:20', level: 'warn', source: 'payments', message: 'Retrying charge in 30s (attempt 2 of 3)' },
  { time: '10:42:31', level: 'info', source: 'api', message: 'GET /orders/4471 200 31ms' },
  { time: '10:42:50', level: 'debug', source: 'queue', message: 'Worker picked job email.receipt' },
  { time: '10:42:51', level: 'error', source: 'mailer', message: 'SMTP timeout after 5000ms' },
  { time: '10:43:02', level: 'info', source: 'api', message: 'GET /health 200 2ms' },
];

export default function LogViewerDemo() {
  return <LogViewer className="w-[44rem] max-w-full" lines={lines} height={260} />;
}
```

## Without React

- HTML and htmx: `<bef-log-viewer>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/log-viewer.json

Source: https://befui.vercel.app/r/log-viewer.json (`files[0].content`).

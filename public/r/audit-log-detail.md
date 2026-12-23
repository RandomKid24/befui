# Audit log with detail panel (`audit-log-detail`)

> List of events on the left and the selected event on the right: who, when, IP, result and a before and after table for every field.

Group: Tables. See it work: https://befui.vercel.app/#/components/audit-log-detail

## When to use it

- History and audit (list and detail). Others for this job: `audit-log-terminal`, `audit-timeline`, `audit-record-history` (one record), `diff-viewer` (before and after text), `compare` (before and after pictures).

## Add it

```bash
npx github:RandomKid24/befui add audit-log-detail
```

```tsx
import { AuditLogDetail } from '@/components/ui/audit-log-detail';
```

The file lands in `src/components/ui/audit-log-detail.tsx`. It comes with: [audit-log](https://befui.vercel.app/r/audit-log.md), [badge](https://befui.vercel.app/r/badge.md).

## Props

### AuditLogDetail
List on the left, full detail on the right. Click an event to see who, when, where from, the result and every before and after value.

- `entries` (required): `AuditEntry[]`
- `className`: `string`

## Types

```ts
interface AuditEntry {
  id: string;
  actor: string;
  action: 'created' | 'updated' | 'deleted' | 'viewed' | 'exported' | string;
  target: string;
  at: Date | string | number;
  ip?: string;
  /** Defaults to `success`. A `failed` row is outlined in red so it stands out. */
  status?: 'success' | 'failed';
  /** Shown under the target as `field  before → after`. */
  changes?: { field: string; from?: string; to?: string }[];
}
```

## Example

```tsx
import { AuditLogDetail } from '@/components/ui/audit-log-detail';
import type { AuditEntry } from '@/components/ui/audit-log';

const h = 3600000;
const entries: AuditEntry[] = [
  { id: '1', actor: 'Meera Iyer', action: 'updated', target: 'Salary structure, Engineering', at: Date.now() - 0.5 * h, ip: '10.0.4.21', changes: [{ field: 'Basic', from: '₹60,000', to: '₹64,000' }, { field: 'HRA', from: '₹24,000', to: '₹25,600' }, { field: 'Approved by', from: 'Pending', to: 'Kabir Shah' }] },
  { id: '2', actor: 'Unknown', action: 'login', target: 'Admin console, 3rd wrong password', at: Date.now() - 1.2 * h, ip: '203.0.113.9', status: 'failed' },
  { id: '3', actor: 'Isha Nair', action: 'created', target: 'Employee EMP-0412', at: Date.now() - 3 * h, ip: '10.0.4.18', changes: [{ field: 'Name', to: 'Ananya Kulkarni' }, { field: 'Department', to: 'Engineering' }] },
  { id: '4', actor: 'Meera Iyer', action: 'viewed', target: 'Payroll, October', at: Date.now() - 5 * h, ip: '10.0.4.21' },
  { id: '5', actor: 'Kabir Shah', action: 'exported', target: 'Payroll report, September', at: Date.now() - 20 * h, ip: '10.0.7.5' },
  { id: '6', actor: 'Rohan Das', action: 'deleted', target: 'Draft offer letter v1', at: Date.now() - 30 * h, ip: '10.0.4.33' },
  { id: '7', actor: 'Aarav Mehta', action: 'updated', target: 'Leave policy 2026', at: Date.now() - 52 * h, ip: '10.0.4.2', changes: [{ field: 'Carry-forward cap', from: '10 days', to: '12 days' }] },
];

export default function AuditLogDetailDemo() {
  return <AuditLogDetail className="w-full max-w-4xl" entries={entries} />;
}
```

## Without React

- HTML and htmx: `<bef-audit-log-detail>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/audit-log-detail.json

Source: https://befui.vercel.app/r/audit-log-detail.json (`files[0].content`).

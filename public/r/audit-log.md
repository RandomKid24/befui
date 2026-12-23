# Audit log (`audit-log`)

> Every event on one row: time, who, action, what (with before and after values), result and IP. Search, an action filter and a failed count on top.

Group: Tables. See it work: https://befui.vercel.app/#/components/audit-log

## When to use it

- History and audit (one row per event). Others for this job: `audit-log-pro` (for daily use), `audit-log-detail` (list and detail), `audit-log-terminal`, `audit-timeline`, `audit-record-history` (one record).

## Add it

```bash
npx github:RandomKid24/befui add audit-log
```

```tsx
import { AuditLog, auditTone, auditStamp, auditDay, auditTime } from '@/components/ui/audit-log';
```

The file lands in `src/components/ui/audit-log.tsx`. It comes with: [badge](https://befui.vercel.app/r/badge.md), [search-input](https://befui.vercel.app/r/search-input.md), [table](https://befui.vercel.app/r/table.md).

## Props

### AuditLog
Every event on one row: when, who, what they did, to what (with before → after values), whether it worked, and from where. Newest first. Search and the action filter sit on top; failed events get a red edge.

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

## Functions

- `auditStamp(d: Date | string | number)`
- `auditDay(d: Date | string | number)`
- `auditTime(d: Date | string | number)`

## Example

```tsx
import { AuditLog, type AuditEntry } from '@/components/ui/audit-log';

const h = 3600000;
const entries: AuditEntry[] = [
  { id: '1', actor: 'Meera Iyer', action: 'updated', target: 'Salary structure, Engineering', at: Date.now() - 0.5 * h, ip: '10.0.4.21', changes: [{ field: 'Basic', from: '₹60,000', to: '₹64,000' }, { field: 'HRA', from: '₹24,000', to: '₹25,600' }, { field: 'Effective from', from: '', to: '01 Nov 2026' }, { field: 'Approved by', from: 'Pending', to: 'Kabir Shah' }] },
  { id: '6', actor: 'Unknown (sign-in)', action: 'login', target: 'Admin console, 3rd wrong password', at: Date.now() - 1.2 * h, ip: '203.0.113.9', status: 'failed' },
  { id: '2', actor: 'Isha Nair', action: 'created', target: 'Employee EMP-0412', at: Date.now() - 3 * h, ip: '10.0.4.18', changes: [{ field: 'Name', to: 'Ananya Kulkarni' }, { field: 'Department', to: 'Engineering' }] },
  { id: '3', actor: 'Kabir Shah', action: 'exported', target: 'Payroll report, September', at: Date.now() - 20 * h, ip: '10.0.7.5' },
  { id: '4', actor: 'Rohan Das', action: 'deleted', target: 'Draft offer letter v1', at: Date.now() - 30 * h, ip: '10.0.4.33' },
  { id: '5', actor: 'Aarav Mehta', action: 'updated', target: 'Leave policy 2026', at: Date.now() - 52 * h, ip: '10.0.4.2', changes: [{ field: 'Carry-forward cap', from: '10 days', to: '12 days' }] },
];

export default function AuditLogDemo() {
  return <AuditLog className="w-full max-w-4xl" entries={entries} />;
}
```

## Without React

- HTML and htmx: `<bef-audit-log>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/audit-log.json

Source: https://befui.vercel.app/r/audit-log.json (`files[0].content`).

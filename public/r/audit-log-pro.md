# Audit log with filters (`audit-log-pro`)

> The audit log for daily use: search, filter by who, action, result and time, click a row for before and after values, paging and CSV export.

Group: Tables. See it work: https://befui.vercel.app/#/components/audit-log-pro

## When to use it

- History and audit (for daily use). Others for this job: `audit-log-detail` (list and detail), `audit-log-terminal`, `audit-timeline`, `audit-record-history` (one record), `diff-viewer` (before and after text).

## Add it

```bash
npx github:RandomKid24/befui add audit-log-pro
```

```tsx
import { AuditLogPro } from '@/components/ui/audit-log-pro';
```

The file lands in `src/components/ui/audit-log-pro.tsx`. It comes with: [audit-log](https://befui.vercel.app/r/audit-log.md), [badge](https://befui.vercel.app/r/badge.md), [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md), [search-input](https://befui.vercel.app/r/search-input.md), [table](https://befui.vercel.app/r/table.md).

## Props

### AuditLogPro
The audit log for daily use: search, filter by who, action, result and time, click a row for the before and after values, page through long logs and export what you see as CSV. Pass entries newest first.

- `entries` (required): `AuditEntry[]`
- `pageSize`: `number`, default `10`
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
import { AuditLogPro } from '@/components/ui/audit-log-pro';
import type { AuditEntry } from '@/components/ui/audit-log';

const h = 3600000;
const people = ['Meera Iyer', 'Isha Nair', 'Kabir Shah', 'Rohan Das', 'Aarav Mehta'];
const things: [string, string, AuditEntry['changes']?][] = [
  ['updated', 'Salary structure, Engineering', [{ field: 'Basic', from: '₹60,000', to: '₹64,000' }, { field: 'HRA', from: '₹24,000', to: '₹25,600' }]],
  ['created', 'Employee EMP-0412', [{ field: 'Name', to: 'Ananya Kulkarni' }, { field: 'Department', to: 'Engineering' }]],
  ['exported', 'Payroll report, September'],
  ['viewed', 'Payroll, October'],
  ['deleted', 'Draft offer letter v1'],
  ['updated', 'Leave policy 2026', [{ field: 'Carry-forward cap', from: '10 days', to: '12 days' }]],
];
const entries: AuditEntry[] = Array.from({ length: 24 }, (_, i) => {
  const [action, target, changes] = things[i % things.length];
  const failed = i % 9 === 4;
  return { id: String(i), actor: failed ? 'Unknown' : people[i % people.length], action: failed ? 'login' : action, target: failed ? 'Admin console, wrong password' : target, at: Date.now() - (i * 3.7 + 0.4) * h, ip: failed ? '203.0.113.9' : `10.0.4.${10 + (i % people.length)}`, ...(failed ? { status: 'failed' as const } : { changes }) };
});

export default function AuditLogProDemo() {
  return <AuditLogPro className="w-full max-w-5xl" entries={entries} />;
}
```

## Without React

- HTML and htmx: `<bef-audit-log-pro>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/audit-log-pro.json

Source: https://befui.vercel.app/r/audit-log-pro.json (`files[0].content`).

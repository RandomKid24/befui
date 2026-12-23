# Approval flow (`approval-flow`)

> Chain of approvers with decisions, comments and times. The current approver gets Approve and Reject buttons.

Group: Planning. See it work: https://befui.vercel.app/#/components/approval-flow

## When to use it

- Plan people and work. Others for this job: `paint-grid` (a weekly on and off plan), `challenge-tracker` (a day-by-day goal), `shift-roster` (a week of shifts, people by days), `gantt`, `swimlane-timeline` (bookings per person or machine).

## Add it

```bash
npx github:RandomKid24/befui add approval-flow
```

```tsx
import { ApprovalFlow } from '@/components/ui/approval-flow';
```

The file lands in `src/components/ui/approval-flow.tsx`. It comes with: [avatar](https://befui.vercel.app/r/avatar.md), [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md).

## Props

### ApprovalFlow
Vertical chain of approvers with each decision, comment and time. The first `pending` step shows Approve and Reject buttons when you pass `onDecide`. You own the steps and update their status in the callback.

- `steps` (required): `ApprovalStep[]`
- `onDecide`: `(id: string, decision: 'approved' | 'rejected', comment: string) => void`
- `className`: `string`

## Types

```ts
interface ApprovalStep {
  id: string;
  approver: string;
  role?: string;
  status: 'approved' | 'pending' | 'rejected' | 'waiting';
  comment?: string;
  at?: string;
}
```

## Example

```tsx
import * as React from 'react';
import { ApprovalFlow, type ApprovalStep } from '@/components/ui/approval-flow';
import { toast } from '@/components/ui/toast';

export default function ApprovalFlowDemo() {
  const [steps, setSteps] = React.useState<ApprovalStep[]>([
    { id: '1', approver: 'Rohan Das', role: 'Team lead', status: 'approved', comment: 'Looks fine, within the team budget.', at: '07 Oct' },
    { id: '2', approver: 'Meera Iyer', role: 'Finance', status: 'pending' },
    { id: '3', approver: 'Aarav Mehta', role: 'CTO', status: 'waiting' },
  ]);
  const decide = (id: string, d: 'approved' | 'rejected', comment: string) => {
    setSteps((l) => l.map((s, i) => {
      if (s.id === id) return { ...s, status: d, comment: comment || undefined, at: 'Just now' };
      if (d === 'approved' && l[i - 1]?.id === id) return { ...s, status: 'pending' };
      return s;
    }));
    toast[d === 'approved' ? 'success' : 'info'](d === 'approved' ? 'Approved' : 'Rejected');
  };
  return (
    <div className="w-full max-w-md rounded-xl border bg-card p-5">
      <p className="mb-4 text-sm font-semibold">Laptop purchase · ₹1,45,000</p>
      <ApprovalFlow steps={steps} onDecide={decide} />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-approval-flow>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/approval-flow.json

Source: https://befui.vercel.app/r/approval-flow.json (`files[0].content`).

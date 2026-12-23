# Project status report (`project-status-report`)

> Project status report: health, milestones done, budget used and open risks up top, then a milestone table, budget bar, risks with owners and next steps.

Group: Reports. See it work: https://befui.vercel.app/#/components/project-status-report

## When to use it

- Reports to read or print. Others for this job: `sprint-report`, `incident-report`, `audit-report`, `inspection-report`, `test-report`.

## Add it

```bash
npx github:RandomKid24/befui add project-status-report
```

```tsx
import { ProjectStatusReport } from '@/components/ui/project-status-report';
```

The file lands in `src/components/ui/project-status-report.tsx`. It comes with: [report-view](https://befui.vercel.app/r/report-view.md).

## Props

### ProjectStatusReport
Weekly or monthly project status: overall health, summary, milestones with state, budget burn, risks with owners and next steps.

- `organization` (required): `string`
- `title` (required): `string`
- `period` (required): `string`. e.g. "1 to 31 October 2026"
- `number`: `string`. Report number or reference
- `generated`: `string`
- `className`: `string`
- `health` (required): `'on track' | 'at risk' | 'off track'`
- `summary` (required): `string`
- `milestones` (required): `Milestone[]`
- `budget`: `{ spent: number; total: number }`. Budget spent and total, in the currency below
- `risks`: `Risk[]`
- `next`: `string[]`
- `currency`: `string`, default `'INR'`
- `locale`: `string`, default `'en-IN'`

## Types

```ts
interface Milestone { name: string; due: string; state: 'done' | Health }

type Health = 'on track' | 'at risk' | 'off track';

interface Risk { risk: string; level: 'high' | 'medium' | 'low'; owner: string; plan?: string }
```

## Example

```tsx
import { ProjectStatusReport } from '@/components/ui/project-status-report';

export default function ProjectStatusReportDemo() {
  return (
    <ProjectStatusReport
      organization="Kiran Foods Pvt Ltd"
      title="Online store rebuild"
      period="Week 7, 9 to 15 November 2026"
      number="PSR-07"
      generated="16 Nov 2026"
      health="at risk"
      summary="Catalogue and checkout are done. Payments are late because the gateway sandbox access took three weeks. We expect to recover two of those weeks if the mobile work starts on Monday."
      milestones={[
        { name: 'Catalogue import', due: '28 Oct', state: 'done' },
        { name: 'Checkout flow', due: '8 Nov', state: 'done' },
        { name: 'Payment gateway', due: '15 Nov', state: 'off track' },
        { name: 'Mobile app beta', due: '6 Dec', state: 'at risk' },
        { name: 'Launch', due: '20 Dec', state: 'on track' },
      ]}
      budget={{ spent: 3420000, total: 4500000 }}
      risks={[
        { risk: 'Gateway approval takes longer than a week', level: 'high', owner: 'Anita Rao', plan: 'Escalated to the bank relationship manager' },
        { risk: 'One mobile developer on leave in December', level: 'medium', owner: 'Imran Shaikh' },
      ]}
      next={['Finish payment integration and test refunds', 'Start mobile beta build', 'Freeze the catalogue on 1 December']}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-project-status-report>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/project-status-report.json

Source: https://befui.vercel.app/r/project-status-report.json (`files[0].content`).

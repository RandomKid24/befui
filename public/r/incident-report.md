# Incident report (`incident-report`)

> Post-incident report: severity, key facts, impact, root cause, timeline and follow-up actions with owners.

Group: Reports. See it work: https://befui.vercel.app/#/components/incident-report

## When to use it

- Reports to read or print. Others for this job: `audit-report`, `inspection-report`, `test-report`, `lab-report`, `feedback-report`.

## Add it

```bash
npx github:RandomKid24/befui add incident-report
```

```tsx
import { IncidentReport } from '@/components/ui/incident-report';
```

The file lands in `src/components/ui/incident-report.tsx`. It comes with: [report-view](https://befui.vercel.app/r/report-view.md).

## Props

### IncidentReport
Post-incident report: severity, key facts, impact, root cause, a timeline and follow-up actions with owners and a done state.

- `organization` (required): `string`
- `title` (required): `string`
- `period` (required): `string`. e.g. "1 to 31 October 2026"
- `number`: `string`. Report number or reference
- `generated`: `string`
- `className`: `string`
- `severity` (required): `'SEV1' | 'SEV2' | 'SEV3'`
- `facts` (required): `{ label: string; value: string }[]`. Short facts row: Duration, Detected by, Incident lead..
- `impact` (required): `string`
- `cause` (required): `string`
- `timeline` (required): `{ time: string; text: string }[]`
- `actions`: `IncidentAction[]`

## Types

```ts
interface IncidentAction { action: string; owner: string; due: string; done?: boolean }
```

## Example

```tsx
import { IncidentReport } from '@/components/ui/incident-report';

export default function IncidentReportDemo() {
  return (
    <IncidentReport
      organization="Kiran Foods Pvt Ltd"
      title="Checkout returned errors"
      period="12 November 2026"
      number="INC-218"
      generated="14 Nov 2026"
      severity="SEV2"
      facts={[
        { label: 'Duration', value: '45 minutes' },
        { label: 'Detected by', value: 'Error rate alert' },
        { label: 'Incident lead', value: 'Imran Shaikh' },
      ]}
      impact="About 8% of card payments failed between 14:02 and 14:47 UTC. No orders were lost; most customers retried and paid."
      cause="A config change lowered the database connection pool limit. Under evening traffic the pool ran out and requests timed out. The change was reviewed but the limit was not part of the review checklist."
      timeline={[
        { time: '14:02', text: 'Error rate alert fires and the on-call engineer is paged.' },
        { time: '14:11', text: 'Last deploy rolled back. Errors continue.' },
        { time: '14:19', text: 'Pool exhaustion found in the database metrics.' },
        { time: '14:47', text: 'Pool limit restored and errors return to normal.' },
      ]}
      actions={[
        { action: 'Add pool limits to the config review checklist', owner: 'Imran Shaikh', due: '20 Nov', done: true },
        { action: 'Alert on pool usage above 80%', owner: 'Meera Joshi', due: '27 Nov' },
        { action: 'Load test checkout at twice evening peak', owner: 'Rohan Desai', due: '4 Dec' },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-incident-report>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/incident-report.json

Source: https://befui.vercel.app/r/incident-report.json (`files[0].content`).

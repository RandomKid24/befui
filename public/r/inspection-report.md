# Inspection report (`inspection-report`)

> Inspection report: result and counts up top, then a table per area with a pass, fail or N/A mark and note for each check.

Group: Reports. See it work: https://befui.vercel.app/#/components/inspection-report

## When to use it

- Reports to read or print. Others for this job: `test-report`, `lab-report`, `feedback-report`, `report-card`, `leaderboard`.

## Add it

```bash
npx github:RandomKid24/befui add inspection-report
```

```tsx
import { InspectionReport } from '@/components/ui/inspection-report';
```

The file lands in `src/components/ui/inspection-report.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md), [report-view](https://befui.vercel.app/r/report-view.md), [table](https://befui.vercel.app/r/table.md).

## Props

### InspectionReport
Site or safety inspection report. Headline result and counts, then one table per area with a pass, fail or N/A mark and a note for each check. Any failed check turns the result to Failed.

- `title` (required): `string`
- `site` (required): `string`
- `date` (required): `string`
- `inspector` (required): `string`
- `number`: `string`
- `sections` (required): `InspectionSection[]`
- `className`: `string`

## Types

```ts
interface InspectionSection { title: string; items: { check: string; result: CheckResult; note?: string }[] }

type CheckResult = 'pass' | 'fail' | 'na';
```

## Example

```tsx
import { InspectionReport } from '@/components/ui/inspection-report';

export default function InspectionReportDemo() {
  return (
    <InspectionReport
      title="Monthly fire and safety inspection"
      number="FS-2026-11"
      site="Kiran Foods warehouse, Bhiwandi, Unit 3"
      date="14 November 2026"
      inspector="Imran Shaikh"
      sections={[
        { title: 'Fire safety', items: [
          { check: 'Extinguishers in date and sealed', result: 'pass' },
          { check: 'Exit routes clear', result: 'fail', note: 'Pallets stacked in front of the east exit.' },
          { check: 'Alarm test completed', result: 'pass' },
          { check: 'Sprinkler valves open', result: 'na' },
        ] },
        { title: 'Electrical', items: [
          { check: 'Panels closed and labelled', result: 'pass' },
          { check: 'No exposed or taped cables', result: 'fail', note: 'Taped extension lead near the packing bench.' },
          { check: 'Earthing test within 12 months', result: 'pass' },
        ] },
        { title: 'Storage', items: [
          { check: 'Racks within load rating', result: 'pass' },
          { check: 'Stacks no higher than 1.8 m', result: 'pass' },
          { check: 'Chemicals kept apart from food stock', result: 'pass' },
        ] },
        { title: 'People', items: [
          { check: 'First aid box stocked', result: 'pass' },
          { check: 'Drill held this quarter', result: 'pass' },
        ] },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-inspection-report>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/inspection-report.json

Source: https://befui.vercel.app/r/inspection-report.json (`files[0].content`).

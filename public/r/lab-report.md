# Lab report (`lab-report`)

> Laboratory results where every row draws its reference range as a track with the value as a marker, so high and low results show at a glance. Flags worked out from the range.

Group: Reports. See it work: https://befui.vercel.app/#/components/lab-report

## When to use it

- Reports to read or print. Others for this job: `feedback-report`, `report-card`, `leaderboard`, `report-view` (from data to a full report), `invoice`.

## Add it

```bash
npx github:RandomKid24/befui add lab-report
```

```tsx
import { LabReport } from '@/components/ui/lab-report';
```

The file lands in `src/components/ui/lab-report.tsx`. It comes with: [report-view](https://befui.vercel.app/r/report-view.md), [table](https://befui.vercel.app/r/table.md).

## Props

### LabReport
Laboratory result report. One table per group: the result, then its reference range drawn as a track with the value as a marker, so out-of-range results are visible without reading the numbers. The H or L flag is worked out from the range.

- `lab` (required): `string`
- `title`: `string`, default `'Laboratory report'`
- `patient` (required): `{ name: string; age: string; sex: string; id: string }`
- `sample` (required): `{ collected: string; reported: string; doctor?: string; type?: string }`
- `results` (required): `LabResult[]`
- `note`: `string`
- `className`: `string`

## Types

```ts
interface LabResult {
  name: string;
  value: number;
  unit: string;
  /** Reference range. */
  low: number;
  high: number;
  group?: string;
}
```

## Example

```tsx
import { LabReport } from '@/components/ui/lab-report';

export default function LabReportDemo() {
  return (
    <LabReport
      lab="Sahyadri Diagnostics"
      patient={{ name: 'Meera Joshi', age: '34 years', sex: 'Female', id: 'SD-558210' }}
      sample={{ collected: '14 Nov 2026, 07:40', reported: '14 Nov 2026, 13:15', doctor: 'Dr. A. Kulkarni', type: 'Blood' }}
      results={[
        { group: 'Complete blood count', name: 'Haemoglobin', value: 10.8, unit: 'g/dL', low: 12, high: 15.5 },
        { group: 'Complete blood count', name: 'White cells', value: 7.2, unit: '10³/µL', low: 4, high: 11 },
        { group: 'Complete blood count', name: 'Platelets', value: 268, unit: '10³/µL', low: 150, high: 410 },
        { group: 'Lipid profile', name: 'Total cholesterol', value: 214, unit: 'mg/dL', low: 125, high: 200 },
        { group: 'Lipid profile', name: 'HDL', value: 52, unit: 'mg/dL', low: 40, high: 60 },
        { group: 'Thyroid', name: 'TSH', value: 2.4, unit: 'mIU/L', low: 0.4, high: 4.0 },
      ]}
      note="Results are for the sample received. Please read them with your doctor along with symptoms and history."
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-lab-report>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/lab-report.json

Source: https://befui.vercel.app/r/lab-report.json (`files[0].content`).

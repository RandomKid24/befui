# Report card (`report-card`)

> School report card screen: student, overall grade and attendance up top, then a marks table per term with average and letter grade per subject, and a teacher note.

Group: Reports. See it work: https://befui.vercel.app/#/components/report-card

## When to use it

- Reports to read or print. Others for this job: `leaderboard`, `report-view` (from data to a full report), `invoice`, `income-statement`, `balance-sheet`.

## Add it

```bash
npx github:RandomKid24/befui add report-card
```

```tsx
import { ReportCard } from '@/components/ui/report-card';
```

The file lands in `src/components/ui/report-card.tsx`. It comes with: [report-view](https://befui.vercel.app/r/report-view.md), [table](https://befui.vercel.app/r/table.md).

## Props

### ReportCard
School report card. Marks per term for each subject with the average and a letter grade (A from 90, B from 75, C from 60, D from 40, F below), headline overall grade and attendance above, and the class teacher's note below.

- `school` (required): `string`
- `year` (required): `string`
- `student` (required): `{ name: string; class: string; roll?: string }`
- `terms` (required): `string[]`
- `subjects` (required): `Subject[]`
- `attendance`: `{ present: number; total: number }`
- `teacherNote`: `string`
- `className`: `string`

## Types

```ts
interface Subject { name: string; /** Marks out of 100, one per term. */ scores: number[]; remark?: string }
```

## Example

```tsx
import { ReportCard } from '@/components/ui/report-card';

export default function ReportCardDemo() {
  return (
    <ReportCard
      school="Saraswati Vidyalaya"
      year="2026 to 2027"
      student={{ name: 'Aarav Kulkarni', class: '8 B', roll: '14' }}
      terms={['Term 1', 'Term 2']}
      attendance={{ present: 168, total: 178 }}
      subjects={[
        { name: 'Mathematics', scores: [92, 96] },
        { name: 'Science', scores: [84, 88], remark: 'Strong in experiments. Write conclusions in full sentences.' },
        { name: 'English', scores: [71, 78] },
        { name: 'Hindi', scores: [66, 62] },
        { name: 'Social studies', scores: [58, 49], remark: 'Needs to revise maps and dates before tests.' },
      ]}
      teacherNote="Aarav is curious and helps others in class. A little more reading at home will lift languages and social studies."
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-report-card>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/report-card.json

Source: https://befui.vercel.app/r/report-card.json (`files[0].content`).

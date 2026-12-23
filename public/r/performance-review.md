# Performance review (`performance-review`)

> Performance review: overall score and employee facts up top, goals scored 1 to 5 with comments, competency scores, strengths and areas to improve.

Group: Reports. See it work: https://befui.vercel.app/#/components/performance-review

## When to use it

- Reports to read or print. Others for this job: `project-status-report`, `sprint-report`, `incident-report`, `audit-report`, `inspection-report`.

## Add it

```bash
npx github:RandomKid24/befui add performance-review
```

```tsx
import { PerformanceReview } from '@/components/ui/performance-review';
```

The file lands in `src/components/ui/performance-review.tsx`. It comes with: [report-view](https://befui.vercel.app/r/report-view.md).

## Props

### PerformanceReview
Individual review: goals scored 1 to 5 with comments, competency scores, strengths, areas to improve, next goals, and an overall score worked out from the goals.

- `organization` (required): `string`
- `title` (required): `string`
- `period` (required): `string`. e.g. "1 to 31 October 2026"
- `number`: `string`. Report number or reference
- `generated`: `string`
- `className`: `string`
- `employee` (required): `{ name: string; role: string; manager: string; tenure?: string }`
- `goals` (required): `ReviewGoal[]`
- `competencies`: `ReviewCompetency[]`
- `strengths`: `string[]`
- `improvements`: `string[]`
- `next`: `string[]`. Next-period goals
- `outcome` (required): `string`. Verdict line, e.g. "Meets expectations"

## Types

```ts
interface ReviewGoal { goal: string; /** 1 to 5. */ rating: number; comment?: string }

interface ReviewCompetency { name: string; rating: number }
```

## Example

```tsx
import { PerformanceReview } from '@/components/ui/performance-review';

export default function PerformanceReviewDemo() {
  return (
    <PerformanceReview
      organization="Kiran Foods Pvt Ltd"
      title="Performance review"
      period="April to September 2026"
      number="PR-H1-0231"
      generated="5 Oct 2026"
      employee={{ name: 'Rohan Desai', role: 'Sales executive', manager: 'Anita Rao', tenure: '2 years 4 months' }}
      outcome="Meets expectations"
      goals={[
        { goal: 'Grow West region revenue by 15%', rating: 4, comment: 'Reached 18%, mostly from two new wholesale accounts.' },
        { goal: 'Keep customer complaints under 2% of orders', rating: 3, comment: 'Averaged 2.1%. September was the only month over.' },
        { goal: 'Update the CRM within a day of every call', rating: 2, comment: 'Done for about half of calls. This made handovers harder.' },
      ]}
      competencies={[
        { name: 'Communication', rating: 4 },
        { name: 'Ownership', rating: 4 },
        { name: 'Planning', rating: 3 },
        { name: 'Teamwork', rating: 3 },
      ]}
      strengths={['Builds trust quickly with new buyers', 'Takes on hard accounts without being asked']}
      improvements={['Keep CRM notes current', 'Plan the week on Monday, not Wednesday']}
      next={['Open three new retail accounts in the South', 'CRM updated daily, checked monthly']}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-performance-review>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/performance-review.json

Source: https://befui.vercel.app/r/performance-review.json (`files[0].content`).

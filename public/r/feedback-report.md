# Feedback report (`feedback-report`)

> Customer feedback report: average rating with change, star distribution, NPS, themes with mentions and a quote, and a summary.

Group: Reports. See it work: https://befui.vercel.app/#/components/feedback-report

## When to use it

- Reports to read or print. Others for this job: `report-card`, `leaderboard`, `report-view` (from data to a full report), `invoice`, `income-statement`.

## Add it

```bash
npx github:RandomKid24/befui add feedback-report
```

```tsx
import { FeedbackReport } from '@/components/ui/feedback-report';
```

The file lands in `src/components/ui/feedback-report.tsx`. It comes with: [report-view](https://befui.vercel.app/r/report-view.md).

## Props

### FeedbackReport
Customer feedback report: average rating with change, response count, a 5-to-1 star distribution, NPS, themes with mentions and a quote, and a summary.

- `organization` (required): `string`
- `title` (required): `string`
- `period` (required): `string`. e.g. "1 to 31 October 2026"
- `number`: `string`. Report number or reference
- `generated`: `string`
- `className`: `string`
- `ratings` (required): `[number, number, number, number, number]`. Count of responses by rating, index 0 is 1 star
- `previousAverage`: `number`. Previous period average, for the change
- `nps`: `number`. Net promoter score, -100 to 100
- `themes` (required): `FeedbackTheme[]`
- `summary`: `string`

## Types

```ts
interface FeedbackTheme { theme: string; mentions: number; /** Average rating for responses that mention it, 1 to 5. */ rating: number; quote?: string }
```

## Example

```tsx
import { FeedbackReport } from '@/components/ui/feedback-report';

export default function FeedbackReportDemo() {
  return (
    <FeedbackReport
      organization="Kiran Foods Pvt Ltd"
      title="Customer feedback report"
      period="October 2026"
      number="CF-2026-10"
      generated="3 Nov 2026"
      ratings={[64, 98, 210, 612, 1043]}
      previousAverage={4.18}
      nps={46}
      themes={[
        { theme: 'Freshness and taste', mentions: 482, rating: 4.7, quote: 'The groundnut oil smells like it was pressed this week.' },
        { theme: 'Delivery time', mentions: 391, rating: 3.4, quote: 'Good product but it came three days after the promised date.' },
        { theme: 'Packaging', mentions: 204, rating: 3.9 },
        { theme: 'Customer support', mentions: 118, rating: 2.8, quote: 'Nobody replied to my refund email for a week.' },
      ]}
      summary="Product quality is the reason people rate us highly. Delivery speed and support replies are the two themes pulling the average down, and both are fixable."
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-feedback-report>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/feedback-report.json

Source: https://befui.vercel.app/r/feedback-report.json (`files[0].content`).

# Test report (`test-report`)

> Test run report: pass rate and verdict, build facts, a table per suite with a pass bar, and each failure with its message and location.

Group: Reports. See it work: https://befui.vercel.app/#/components/test-report

## When to use it

- Reports to read or print. Others for this job: `lab-report`, `feedback-report`, `report-card`, `leaderboard`, `report-view` (from data to a full report).

## Add it

```bash
npx github:RandomKid24/befui add test-report
```

```tsx
import { TestReport } from '@/components/ui/test-report';
```

The file lands in `src/components/ui/test-report.tsx`. It comes with: [report-view](https://befui.vercel.app/r/report-view.md).

## Props

### TestReport
Test run report: pass rate and verdict, a table per suite with a pass bar, the build facts, and each failure with its message and location.

- `organization` (required): `string`
- `title` (required): `string`
- `period` (required): `string`. e.g. "1 to 31 October 2026"
- `number`: `string`. Report number or reference
- `generated`: `string`
- `className`: `string`
- `facts` (required): `{ label: string; value: string }[]`. Build, branch and environment facts shown at the top
- `suites` (required): `TestSuite[]`
- `failures`: `TestFailure[]`

## Types

```ts
interface TestSuite { name: string; passed: number; failed: number; skipped?: number; /** Seconds. */ duration?: number }

interface TestFailure { test: string; message: string; where?: string }
```

## Example

```tsx
import { TestReport } from '@/components/ui/test-report';

export default function TestReportDemo() {
  return (
    <TestReport
      organization="Kiran Foods Pvt Ltd"
      title="Test run report"
      period="Release 2.4.0, 15 November 2026"
      number="RUN-8812"
      generated="15 Nov 2026"
      facts={[
        { label: 'Branch', value: 'release/2.4' },
        { label: 'Commit', value: 'a41f9c2' },
        { label: 'Environment', value: 'staging' },
      ]}
      suites={[
        { name: 'Catalogue', passed: 142, failed: 0, duration: 38 },
        { name: 'Checkout', passed: 96, failed: 2, skipped: 3, duration: 121 },
        { name: 'Payments', passed: 71, failed: 1, duration: 84 },
        { name: 'Accounts and login', passed: 118, failed: 0, skipped: 1, duration: 52 },
      ]}
      failures={[
        { test: 'Checkout applies coupon after address change', message: 'Expected total 1,180 but received 1,310', where: 'checkout/coupon.spec.ts:64' },
        { test: 'Checkout keeps cart across sign-in', message: 'Cart was empty after redirect', where: 'checkout/cart.spec.ts:112' },
        { test: 'Payments retry after a gateway timeout', message: 'Timed out after 5000 ms waiting for a second attempt', where: 'payments/retry.spec.ts:31' },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-test-report>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/test-report.json

Source: https://befui.vercel.app/r/test-report.json (`files[0].content`).

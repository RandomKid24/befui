# Alert (`alert`)

> Inline message in info, success, warning and danger.

Group: Feedback. See it work: https://befui.vercel.app/#/components/alert

## When to use it

- Tell the user (inline). Others for this job: `banner` (whole page), `notification-center` (bell and list), `notification-preferences`, `cookie-consent`, `update-progress`.

## Add it

```bash
npx github:RandomKid24/befui add alert
```

```tsx
import { Alert } from '@/components/ui/alert';
```

The file lands in `src/components/ui/alert.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### Alert

- `variant`: `'info' | 'success' | 'warning' | 'danger'`, default `'info'`
- `title`: `string`
- `className`: `string`
- `children`: `React.ReactNode`

## Example

```tsx
import { Alert } from '@/components/ui/alert';

export default function AlertDemo() {
  return (
    <div className="grid w-full max-w-lg gap-3">
      <Alert variant="info" title="Payroll locks on the 25th">Submit attendance corrections before then.</Alert>
      <Alert variant="success" title="Leave approved" />
      <Alert variant="warning" title="3 documents expire this month">Review them in the compliance tab.</Alert>
      <Alert variant="danger" title="Sync failed">The biometric device did not respond. Retrying in 5 minutes.</Alert>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-alert>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/alert.json
- Flutter: `BefAlert`, added with `npx github:RandomKid24/befui add alert --flutter`

Source: https://befui.vercel.app/r/alert.json (`files[0].content`).

# Error state (`error-state`)

> Full-section error or not found screen with a code or icon, explanation and retry actions.

Group: Feedback. See it work: https://befui.vercel.app/#/components/error-state

## When to use it

- Loading, empty, failed. Others for this job: `pull-to-refresh`, `skeleton`, `chart-skeleton`, `loader`, `spinner`.
- Errors. Others for this job: `block:not-found-page`, `block:server-error-page`.

## Add it

```bash
npx github:RandomKid24/befui add error-state
```

```tsx
import { ErrorState } from '@/components/ui/error-state';
```

The file lands in `src/components/ui/error-state.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### ErrorState
Something went wrong: big status code or icon, a title, an explanation and a retry or back action. Pass buttons as children.

- `code`: `string | number`. e.g. 404 or 500. Shown large; falls back to an alert icon
- `title` (required): `string`
- `description`: `string`
- `icon`: `React.ReactNode`
- `children`: `React.ReactNode`
- `className`: `string`

## Example

```tsx
import { Button } from '@/components/ui/button';
import { ErrorState } from '@/components/ui/error-state';
import { RefreshIcon } from '@/components/ui/icons';

export default function ErrorStateDemo() {
  return (
    <div className="grid w-full gap-2 sm:grid-cols-2">
      <ErrorState code={404} title="Page not found" description="The page you are looking for was moved or never existed.">
        <Button variant="outline">Go back</Button>
        <Button>Home</Button>
      </ErrorState>
      <ErrorState title="We could not load payroll" description="The server did not respond. Your data is safe. Try again in a moment.">
        <Button variant="outline"><RefreshIcon /> Try again</Button>
      </ErrorState>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-error-state>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/error-state.json
- Flutter: `BefErrorState`, added with `npx github:RandomKid24/befui add error-state --flutter`

Source: https://befui.vercel.app/r/error-state.json (`files[0].content`).

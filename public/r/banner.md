# Banner (`banner`)

> Announcement bar that collapses smoothly when dismissed.

Group: Feedback. See it work: https://befui.vercel.app/components/banner

## When to use it

- Tell the user (whole page). Others for this job: `notification-center` (bell and list), `notification-preferences`, `cookie-consent`, `update-progress`, `toast` (passes by).

## Add it

```bash
npx github:RandomKid24/befui add banner
```

```tsx
import { Banner } from '@/components/ui/banner';
```

The file lands in `src/components/ui/banner.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### Banner
Full-width announcement bar that collapses smoothly when dismissed. Pass `persistKey` to keep it dismissed across visits.

- `children` (required): `React.ReactNode`
- `action`: `React.ReactNode`
- `onDismiss`: `() => void`
- `persistKey`: `string`
- `className`: `string`

## Example

```tsx
import { Banner } from '@/components/ui/banner';

export default function BannerDemo() {
  return (
    <div className="w-full overflow-hidden rounded-lg border">
      <Banner persistKey="payroll-2" action={<a href="/changelog" className="underline underline-offset-2">Read more</a>}>Payroll 2.0 is live for everyone.</Banner>
      <div className="p-6 text-sm text-muted-foreground">Dismiss the bar and the page slides up. With persistKey it stays gone on your next visit (clear site data to see it again).</div>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-banner>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/banner.json
- Flutter: `BefBanner`, added with `npx github:RandomKid24/befui add banner --flutter`

Source: https://befui.vercel.app/r/banner.json (`files[0].content`).

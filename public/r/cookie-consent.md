# Cookie consent (`cookie-consent`)

> Bottom-left consent card that remembers Accept or Decline.

Group: Feedback. See it work: https://befui.vercel.app/#/components/cookie-consent

## When to use it

- Tell the user. Others for this job: `update-progress`, `toast` (passes by), `alert` (inline), `banner` (whole page), `notification-center` (bell and list).

## Add it

```bash
npx github:RandomKid24/befui add cookie-consent
```

```tsx
import { CookieConsent } from '@/components/ui/cookie-consent';
```

The file lands in `src/components/ui/cookie-consent.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md).

## Props

### CookieConsent
Bottom-left consent card. Remembers the choice in localStorage under `storageKey`, so it only shows once.

- `onChoice`: `(accepted: boolean) => void`
- `storageKey`: `string`, default `'befui-consent'`
- `title`: `string`, default `'We use cookies'`
- `children`: `React.ReactNode`, default `'Essential cookies keep the site working. Analytics cookies help us improve i...`
- `className`: `string`

## Example

```tsx
import { CookieConsent } from '@/components/ui/cookie-consent';

// Uses a throwaway key so the demo shows every time you reload.
export default function CookieConsentDemo() {
  return <CookieConsent storageKey="befui-demo-consent-never-saved" className="absolute" />;
}
```

## Without React

- HTML and htmx: `<bef-cookie-consent>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/cookie-consent.json

Source: https://befui.vercel.app/r/cookie-consent.json (`files[0].content`).

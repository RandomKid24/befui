# Login pass (`login-pass`)

> A full sign-in screen with an entry pass that fills in from the email and gets stamped. Domain typo hint, Caps Lock warning, loading, refused and signed-in states.

Group: Inputs. See it work: https://befui.vercel.app/#/components/login-pass

## When to use it

- Whole forms (sign-in screen). Others for this job: `nps-survey`, `stepper`, `schema-form` (from a description), `form-wizard` (in steps).

## Add it

```bash
npx github:RandomKid24/befui add login-pass
```

```tsx
import { LoginPass, suggestEmail } from '@/components/ui/login-pass';
```

The file lands in `src/components/ui/login-pass.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [checkbox](https://befui.vercel.app/r/checkbox.md), [input](https://befui.vercel.app/r/input.md), [label](https://befui.vercel.app/r/label.md), [password-input](https://befui.vercel.app/r/password-input.md).

## Props

### LoginPass
A sign-in screen where an entry pass fills in from the email, so a wrong account or domain typo is visible before submitting.

- `onSignIn` (required): `(values: LoginValues) => Promise<void> | void`. Check the credentials here. Throw an Error to show its message; resolve to mark the pass admitted, then redirect
- `onForgotPassword`: `(email: string) => void`. Shows "Forgot password?" and gets whatever is in the email field
- `appName`: `string`, default `'Acme'`
- `className`: `string`

## Types

```ts
interface LoginValues { email: string; password: string; remember: boolean }
```

## Functions

- `suggestEmail(email: string): string | null`: "ana@gmial.com" gives "ana@gmail.com"; null when the domain looks fine.

## Example

```tsx
import { LoginPass } from '@/components/ui/login-pass';

export default function LoginPassDemo() {
  return (
    <LoginPass
      className="min-h-[36rem] max-w-4xl overflow-hidden rounded-xl border"
      onForgotPassword={() => {}}
      // Demo only: any password of 8 or more characters gets in. Call your auth API here.
      onSignIn={async ({ password }) => {
        await new Promise((r) => setTimeout(r, 900));
        if (password.length < 8) throw new Error('That email and password do not match. For this demo, use 8 or more characters.');
      }}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-login-pass>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/login-pass.json

Source: https://befui.vercel.app/r/login-pass.json (`files[0].content`).

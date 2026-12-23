# Label and Field (`label`)

> Label with required marker, plus Field for label, control and hint or error.

Group: Inputs. See it work: https://befui.vercel.app/#/components/label

## When to use it

- Type something (Field: label, hint and error). Others for this job: `input`, `autosize-textarea`, `input-group` (https:// or .com attached), `currency-input`, `number-stepper`.

## Add it

```bash
npx github:RandomKid24/befui add label
```

```tsx
import { Label, Field } from '@/components/ui/label';
```

The file lands in `src/components/ui/label.tsx`. npm packages: `@radix-ui/react-label`.

## Props

### Label

- `required`: `boolean`

Also takes <label> attributes.

### Field
Label + control + hint/error, the usual form row.

- `label`: `string`
- `hint`: `string`
- `error`: `string`
- `required`: `boolean`
- `htmlFor`: `string`
- `className`: `string`
- `children` (required): `React.ReactNode`

## Example

```tsx
import { Field, Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

export default function LabelDemo() {
  return (
    <div className="grid w-full max-w-sm gap-5">
      <div className="grid gap-1.5">
        <Label htmlFor="a" required>
          Label on its own
        </Label>
        <Input id="a" />
      </div>
      <Field label="Field wraps label, control and message" htmlFor="b" hint="Shown under the control.">
        <Input id="b" />
      </Field>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-label>`, `<bef-field>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/label.json
- Flutter: `BefLabel`, `BefField`, added with `npx github:RandomKid24/befui add label --flutter`

Source: https://befui.vercel.app/r/label.json (`files[0].content`).

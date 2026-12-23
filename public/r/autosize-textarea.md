# Autosize textarea (`autosize-textarea`)

> A textarea that grows with the text up to a set number of lines, then scrolls, with an optional live character counter.

Group: Inputs. See it work: https://befui.vercel.app/#/components/autosize-textarea

## When to use it

- Type something. Others for this job: `input-group` (https:// or .com attached), `currency-input`, `number-stepper`, `phone-input`, `password-input`.

## Add it

```bash
npx github:RandomKid24/befui add autosize-textarea
```

```tsx
import { AutosizeTextarea } from '@/components/ui/autosize-textarea';
```

The file lands in `src/components/ui/autosize-textarea.tsx`. It comes with: [input](https://befui.vercel.app/r/input.md).

## Props

### AutosizeTextarea
A textarea that grows with what is typed, up to `maxRows`, then scrolls. `maxLength` adds a live counter that turns red at the limit. Works controlled (`value`) or not.

- `minRows`: `number`, default `2`
- `maxRows`: `number`, default `10`
- `showCount`: `boolean`, default `true`

Also takes <textarea> attributes without rows.

## Example

```tsx
import { AutosizeTextarea } from '@/components/ui/autosize-textarea';
import { Field } from '@/components/ui/label';

export default function AutosizeTextareaDemo() {
  return (
    <Field label="Message" htmlFor="msg" hint="Grows as you type, up to eight lines.">
      <AutosizeTextarea id="msg" className="w-96 max-w-full" minRows={2} maxRows={8} maxLength={280} placeholder="Write something..." defaultValue={'Hi team,\nThe launch moved to Friday.'} />
    </Field>
  );
}
```

## Without React

- HTML and htmx: `<bef-autosize-textarea>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/autosize-textarea.json

Source: https://befui.vercel.app/r/autosize-textarea.json (`files[0].content`).

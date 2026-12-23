# Input group (`input-group`)

> One field with text, icons or buttons attached at the start or end, like https:// or .com.

Group: Inputs. See it work: https://befui.vercel.app/#/components/input-group

## When to use it

- Type something (https:// or .com attached). Others for this job: `currency-input`, `number-stepper`, `phone-input`, `password-input`, `otp-input`.

## Add it

```bash
npx github:RandomKid24/befui add input-group
```

```tsx
import { InputGroup, InputGroupInput, InputAddon } from '@/components/ui/input-group';
```

The file lands in `src/components/ui/input-group.tsx`.

## Props

### InputGroup
One bordered field that holds addons and an input, with a single focus ring around the row. Put children in reading order.

Takes <div> attributes.

### InputGroupInput
Borderless input for use inside InputGroup.

Takes <input> attributes.

### InputAddon
Text, an icon or a small button attached to one end of an InputGroup.

- `side`: `'start' | 'end'`, default `'start'`. Which edge of the field it sits on, so the divider goes on the inner side

Also takes <div> attributes.

## Example

```tsx
import { Button } from '@/components/ui/button';
import { SearchIcon } from '@/components/ui/icons';
import { InputAddon, InputGroup, InputGroupInput } from '@/components/ui/input-group';

export default function InputGroupDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <InputGroup>
        <InputAddon>https://</InputAddon>
        <InputGroupInput aria-label="Site name" placeholder="befui" />
        <InputAddon side="end">.com</InputAddon>
      </InputGroup>
      <InputGroup>
        <InputAddon>$</InputAddon>
        <InputGroupInput aria-label="Amount" type="number" placeholder="0.00" />
        <InputAddon side="end">USD</InputAddon>
      </InputGroup>
      <InputGroup>
        <InputAddon className="border-e-0 bg-transparent pe-0"><SearchIcon /></InputAddon>
        <InputGroupInput aria-label="Search" placeholder="Search components" />
        <InputAddon side="end" className="border-s-0 bg-transparent px-1.5"><Button size="xs">Go</Button></InputAddon>
      </InputGroup>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-input-group>`, `<bef-input-group-input>`, `<bef-input-addon>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/input-group.json
- Flutter: `BefInputGroup`, added with `npx github:RandomKid24/befui add input-group --flutter`

Source: https://befui.vercel.app/r/input-group.json (`files[0].content`).

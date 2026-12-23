# Select (`select`)

> Styled dropdown with groups, built on Radix Select.

Group: Inputs. See it work: https://befui.vercel.app/#/components/select

## When to use it

- Pick a value. Others for this job: `combobox` (searchable, one or many), `autocomplete` (suggests as you type), `radio-group`, `segmented` (2 to 5 views), `chip`.

## Add it

```bash
npx github:RandomKid24/befui add select
```

```tsx
import { Select, SelectGroup, SelectValue, SelectTrigger, SelectContent, SelectLabel, SelectItem } from '@/components/ui/select';
```

The file lands in `src/components/ui/select.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md). npm packages: `@radix-ui/react-select`.

## Props

### Select

- `children`: `React.ReactNode`
- `open`: `boolean`
- `defaultOpen`: `boolean`
- `onOpenChange`: `(open: boolean) => void`
- `dir`: `'ltr' | 'rtl'`
- `name`: `string`
- `autoComplete`: `string`
- `disabled`: `boolean`
- `required`: `boolean`
- `form`: `string`
- `value`: `string`
- `defaultValue`: `string`
- `onValueChange`: `(value: string) => void`

### SelectGroup

Takes <div> attributes.

### SelectValue

- `placeholder`: `React.ReactNode`

Also takes <span> attributes.

### SelectTrigger

Takes <button> attributes.

### SelectContent

- `side`: `'top' | 'right' | 'bottom' | 'left'`
- `sideOffset`: `number`
- `align`: `'start' | 'center' | 'end'`
- `alignOffset`: `number`
- `onPlaced`: `() => void`
- `position`: `'item-aligned' | 'popper'`, default `'popper'`

Also takes <div> attributes, the placing and dismiss props of its Radix part.

### SelectLabel

Takes <div> attributes.

### SelectItem

- `value` (required): `string`
- `disabled`: `boolean`
- `textValue`: `string`

Also takes <div> attributes.

## Example

```tsx
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function SelectDemo() {
  return (
    <div className="w-64">
      <Select defaultValue="eng">
        <SelectTrigger aria-label="Department">
          <SelectValue placeholder="Department" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Departments</SelectLabel>
            <SelectItem value="eng">Engineering</SelectItem>
            <SelectItem value="design">Design</SelectItem>
            <SelectItem value="sales">Sales</SelectItem>
            <SelectItem value="hr">People & Culture</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-select>`, `<bef-select-group>`, `<bef-select-value>`, `<bef-select-trigger>`, `<bef-select-content>`, `<bef-select-label>`, `<bef-select-item>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/select.json
- Flutter: `BefSelectOption`, `BefSelect`, added with `npx github:RandomKid24/befui add select --flutter`

Source: https://befui.vercel.app/r/select.json (`files[0].content`).

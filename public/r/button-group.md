# Button group (`button-group`)

> Buttons joined into one row or column with shared borders and rounded outer corners.

Group: Inputs. See it work: https://befui.vercel.app/#/components/button-group

## When to use it

- Pick a value. Others for this job: `slider`, `range-slider`, `transfer-list` (two lists), `color-picker`, `gradient-picker`.

## Add it

```bash
npx github:RandomKid24/befui add button-group
```

```tsx
import { ButtonGroup } from '@/components/ui/button-group';
```

The file lands in `src/components/ui/button-group.tsx`.

## Props

### ButtonGroup
Joins buttons into one row or column: shared borders, rounded outer corners only.

- `orientation`: `'horizontal' | 'vertical'`, default `'horizontal'`

Also takes <div> attributes.

## Example

```tsx
import { Button } from '@/components/ui/button';
import { ButtonGroup } from '@/components/ui/button-group';
import { MinusIcon, PlusIcon } from '@/components/ui/icons';

export default function ButtonGroupDemo() {
  return (
    <div className="flex flex-wrap items-start gap-8">
      <ButtonGroup aria-label="Range">
        <Button variant="outline">Day</Button>
        <Button variant="outline">Week</Button>
        <Button variant="outline">Month</Button>
      </ButtonGroup>
      <ButtonGroup orientation="vertical" aria-label="Zoom">
        <Button variant="outline" size="icon" aria-label="Zoom in"><PlusIcon /></Button>
        <Button variant="outline" size="icon" aria-label="Zoom out"><MinusIcon /></Button>
      </ButtonGroup>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-button-group>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/button-group.json
- Flutter: `BefButtonGroup`, added with `npx github:RandomKid24/befui add button-group --flutter`

Source: https://befui.vercel.app/r/button-group.json (`files[0].content`).

# Switch (`switch`)

> On/off toggle for settings that apply immediately.

Group: Inputs. See it work: https://befui.vercel.app/#/components/switch

## When to use it

- Pick a value. Others for this job: `toggle`, `toggle-group`, `button-group`, `slider`, `range-slider`.

## Add it

```bash
npx github:RandomKid24/befui add switch
```

```tsx
import { Switch } from '@/components/ui/switch';
```

The file lands in `src/components/ui/switch.tsx`. npm packages: `@radix-ui/react-switch`.

## Props

### Switch

- `checked`: `boolean`
- `defaultChecked`: `boolean`
- `required`: `boolean`
- `onCheckedChange`: `(checked: boolean) => void`

Also takes <button> attributes.

## Example

```tsx
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';

export default function SwitchDemo() {
  return (
    <div className="grid gap-3">
      <div className="flex items-center gap-3">
        <Switch id="s1" defaultChecked />
        <Label htmlFor="s1">Auto-approve short leaves</Label>
      </div>
      <div className="flex items-center gap-3">
        <Switch id="s2" />
        <Label htmlFor="s2">Weekly digest</Label>
      </div>
      <div className="flex items-center gap-3">
        <Switch id="s3" disabled />
        <Label htmlFor="s3">Disabled</Label>
      </div>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-switch>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/switch.json
- Flutter: `BefSwitch`, added with `npx github:RandomKid24/befui add switch --flutter`

Source: https://befui.vercel.app/r/switch.json (`files[0].content`).

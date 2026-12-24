# Mention input (`mention-input`)

> Textarea that suggests people when you type @. Arrow keys and Enter pick.

Group: Inputs. See it work: https://befui.vercel.app/components/mention-input

## When to use it

- Type something. Others for this job: `inline-edit`, `rich-text-editor`, `coupon-input`, `shortcut-recorder`, `signature-field`.

## Add it

```bash
npx github:RandomKid24/befui add mention-input
```

```tsx
import { MentionInput } from '@/components/ui/mention-input';
```

The file lands in `src/components/ui/mention-input.tsx`. It comes with: [avatar](https://befui.vercel.app/r/avatar.md).

## Props

### MentionInput
Textarea that suggests people when you type

- `value` (required): `string`
- `onChange` (required): `(value: string) => void`
- `people` (required): `Mentionable[]`
- `placeholder`: `string`, default `'Write a comment, @ to mention'`
- `rows`: `number`, default `3`
- `className`: `string`

## Types

```ts
interface Mentionable {
  id: string;
  name: string;
  role?: string;
}
```

## Example

```tsx
import * as React from 'react';
import { Avatar } from '@/components/ui/avatar';
import { MentionInput } from '@/components/ui/mention-input';

const people = [
  { id: '1', name: 'Aarav', role: 'Engineering' },
  { id: '2', name: 'Diya', role: 'Design' },
  { id: '3', name: 'Rohan', role: 'Sales' },
  { id: '4', name: 'Isha', role: 'People Ops' },
  { id: '5', name: 'Kabir', role: 'Finance' },
];

export default function MentionInputDemo() {
  const [text, setText] = React.useState('I can, together with @');
  return (
    <div className="w-full max-w-md pb-40">
      <div className="mb-4 flex gap-3 text-sm"><Avatar name="Meera Iyer" /><p><b className="font-medium">Meera Iyer</b> <span className="text-xs text-muted-foreground">10 minutes ago</span><br />Who can check the new offer letter before it goes out?</p></div>
      <MentionInput value={text} onChange={setText} people={people} />
      <p className="mt-2 px-1 text-xs text-muted-foreground">Type @ then a name. Arrow keys and Enter pick.</p>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-mention-input>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/mention-input.json

Source: https://befui.vercel.app/r/mention-input.json (`files[0].content`).

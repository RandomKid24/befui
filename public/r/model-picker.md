# Model picker (`model-picker`)

> Compact button that opens a list of models with a description, context size and tags such as Fast or Vision.

Group: AI. See it work: https://befui.vercel.app/components/model-picker

## When to use it

- Pick a value. Others for this job: `select`, `combobox` (searchable, one or many), `autocomplete` (suggests as you type), `radio-group`, `segmented` (2 to 5 views).

## Add it

```bash
npx github:RandomKid24/befui add model-picker
```

```tsx
import { ModelPicker } from '@/components/ui/model-picker';
```

The file lands in `src/components/ui/model-picker.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md), [popover](https://befui.vercel.app/r/popover.md).

## Props

### ModelPicker
Picker for which model answers: a compact button that opens a list with each model's description, context size and tags.

- `models` (required): `Model[]`
- `value` (required): `string`
- `onValueChange` (required): `(id: string) => void`
- `className`: `string`

## Types

```ts
interface Model {
  id: string;
  name: string;
  /** One line on what it is good at. */
  description?: string;
  /** Context window, already formatted, e.g. "200K". */
  context?: string;
  /** Small tags such as "Fast", "Vision" or "$$". */
  tags?: string[];
}
```

## Example

```tsx
import * as React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowUpIcon } from '@/components/ui/icons';
import { ModelPicker, type Model } from '@/components/ui/model-picker';

const models: Model[] = [
  { id: 'fast', name: 'Swift', description: 'Quick answers for everyday questions.', context: '128K', tags: ['Fast', 'Low cost'] },
  { id: 'balanced', name: 'Balanced', description: 'The default: good at writing, analysis and code.', context: '200K', tags: ['Vision', 'Tools'] },
  { id: 'deep', name: 'Deep', description: 'Slower, for hard problems and long documents.', context: '1M', tags: ['Reasoning', 'Vision', 'Tools'] },
];

export default function ModelPickerDemo() {
  const [id, setId] = React.useState('balanced');
  return (
    <div className="w-full max-w-md rounded-xl border border-input bg-card p-3 shadow-sm">
      <textarea aria-label="Message" rows={2} placeholder="Ask about leave, pay or a policy" className="w-full resize-none bg-transparent px-1 text-sm outline-none placeholder:text-muted-foreground" />
      <div className="flex items-center justify-between"><ModelPicker models={models} value={id} onValueChange={setId} /><Button size="icon-sm" aria-label="Send"><ArrowUpIcon /></Button></div>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-model-picker>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/model-picker.json
- Flutter: `BefModel`, `BefModelPicker`, added with `npx github:RandomKid24/befui add model-picker --flutter`

Source: https://befui.vercel.app/r/model-picker.json (`files[0].content`).

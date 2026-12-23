# Transfer list (`transfer-list`)

> Two lists with arrows between them: tick items and move them across, each side with search and select all. For roles, columns or members.

Group: Inputs. See it work: https://befui.vercel.app/#/components/transfer-list

## When to use it

- Pick a value (two lists). Others for this job: `color-picker`, `gradient-picker`, `rating`, `model-picker`, `select`.

## Add it

```bash
npx github:RandomKid24/befui add transfer-list
```

```tsx
import { TransferList } from '@/components/ui/transfer-list';
```

The file lands in `src/components/ui/transfer-list.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [checkbox](https://befui.vercel.app/r/checkbox.md), [icons](https://befui.vercel.app/r/icons.md).

## Props

### TransferList
Two lists with arrows between them: tick items on one side and move them across. For choosing roles, columns or members from a pool. Controlled with `value` (the chosen values) and `onChange`. Each side has its own search and a select-all box.

- `items` (required): `TransferItem[]`
- `value` (required): `string[]`
- `onChange` (required): `(value: string[]) => void`
- `titles`: `[string, string]`, default `['Available', 'Selected']`
- `searchable`: `boolean`, default `true`
- `className`: `string`

## Types

```ts
interface TransferItem {
  value: string;
  label: string;
  disabled?: boolean;
}
```

## Example

```tsx
import * as React from 'react';
import { TransferList } from '@/components/ui/transfer-list';

const roles = ['Viewer', 'Commenter', 'Editor', 'Billing admin', 'Workspace admin', 'Auditor', 'Support agent', 'Developer'].map((l) => ({ value: l.toLowerCase().replace(/\s+/g, '-'), label: l, disabled: l === 'Workspace admin' }));

export default function TransferListDemo() {
  const [value, setValue] = React.useState(['viewer', 'editor']);
  return <TransferList className="w-[40rem] max-w-full" items={roles} value={value} onChange={setValue} titles={['Roles', 'Assigned']} />;
}
```

## Without React

- HTML and htmx: `<bef-transfer-list>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/transfer-list.json

Source: https://befui.vercel.app/r/transfer-list.json (`files[0].content`).
